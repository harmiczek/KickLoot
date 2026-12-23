(function () {
    'use strict';

    const API = 'https://web.kick.com/api/v1';
    const API_V2 = 'https://web.kick.com/api/v2';
    const EP_CHALLENGES  = API + '/gamification/challenges';
    const EP_CH_REWARDS  = (id) => `${API}/gamification/challenges/${encodeURIComponent(id)}/rewards`;
    const EP_CH_CLAIM    = (id) => `${API}/gamification/challenges/${encodeURIComponent(id)}/claim`;
    const EP_STREAK      = API + '/gamification/streak?window_size=7';
    const EP_REWARDS_INV = API_V2 + '/rewards?include_daily_rewards=true';
    const EP_DROPS           = API + '/drops/progress';
    const EP_DROPS_CAMPAIGNS = API + '/drops/campaigns';
    const EP_DROPS_CLAIM     = API + '/drops/claim';

    const LOG = '[KickLoot]';
    const log = (...a) => console.log(LOG, ...a);
    const TAB_ID = Math.random().toString(36).slice(2);
    const EXT_NAME = 'KickLoot';

    function formatBadgeMinutes(mins) {
        if (mins <= 180) return mins.toString();
        return Math.ceil(mins / 60) + 'h';
    }

    function formatTooltipMinutes(mins) {
        if (mins < 60) return `${mins}m`;
        const h = Math.floor(mins / 60);
        const m = mins % 60;
        return m > 0 ? `${h}h ${m}m` : `${h}h`;
    }

    function updateBadge(status, val = '', challenges = [], customTooltip = null, nextResetAt = null, streak = null) {
        let text = '';
        let color = '#555555';
        let tooltip = customTooltip || EXT_NAME;

        if (status === 'claimed') {
            text = '✔';
            color = '#53F700';
            tooltip = customTooltip || `${EXT_NAME}: All rewards claimed!`;
        } else if (status === 'progress') {
            text = formatBadgeMinutes(val);
            color = '#FF9900';
            tooltip = customTooltip || `${EXT_NAME}: ${val} minutes remaining`;
        } else if (status === 'ready') {
            text = 'R';
            color = '#53F700';
            tooltip = customTooltip || `${EXT_NAME}: Ready to claim!`;
        } else if (status === 'logged_out') {
            text = '?';
            color = '#666666';
            tooltip = customTooltip || `${EXT_NAME}: Log in to Kick.com`;
        } else if (status === 'error') {
            text = 'ERR';
            color = '#FF0000';
            tooltip = customTooltip || `${EXT_NAME}: Error checking status`;
        } else if (status === 'loading') {
            text = '...';
            color = '#555555';
            tooltip = customTooltip || `${EXT_NAME}: Initializing...`;
        }

        window.postMessage({
            source: 'KICK_AUTO_CLAIM',
            type: 'UPDATE_BADGE',
            status: status,
            val: val,
            text: text,
            color: color,
            tooltip: tooltip,
            challenges: challenges,
            nextResetAt: nextResetAt,
            streak: typeof streak === 'number' ? streak : null
        }, '*');
    }

    function publishDrops(drops) {
        window.postMessage({
            source: 'KICK_AUTO_CLAIM',
            type: 'UPDATE_DROPS',
            drops: Array.isArray(drops) ? drops : []
        }, '*');
    }

    function sessionToken() {
        const m = document.cookie.match(/(?:^|;\s*)session_token=([^;]+)/);
        return m ? decodeURIComponent(m[1]) : null;
    }
    const loggedIn = () => /(?:^|;\s*)session_token=/.test(document.cookie);

    function apiHeaders(extra) {
        const h = Object.assign({ 'Accept': 'application/json', 'x-app-platform': 'web' }, extra || {});
        const tok = sessionToken();
        if (tok) h['Authorization'] = 'Bearer ' + tok;
        return h;
    }
    const apiGet  = (url) => fetch(url, { method: 'GET', credentials: 'include', headers: apiHeaders() });
    const apiPost = (url, body) => fetch(url, {
        method: 'POST', credentials: 'include',
        headers: apiHeaders({ 'Content-Type': 'application/json' }),
        body: body ? JSON.stringify(body) : null,
    });

    const readState = (key) => {
        try { return JSON.parse(localStorage.getItem(key)) || {}; }
        catch (e) { return {}; }
    };
    const writeState = (key, patch) => {
        const next = Object.assign({}, readState(key), patch);
        try { localStorage.setItem(key, JSON.stringify(next)); } catch (e) {}
        return next;
    };
    const inBackoff  = (key) => { const s = readState(key); return typeof s.backoffUntil === 'number' && Date.now() < s.backoffUntil; };
    const setBackoff = (key, ms) => writeState(key, { backoffUntil: Date.now() + ms });

    const LOCK_TTL_MS = 60_000;
    const readLock = (key) => { try { return JSON.parse(localStorage.getItem(key)) || null; } catch (e) { return null; } };
    const ownsLock = (key) => { const l = readLock(key); return !!l && l.tab === TAB_ID && Date.now() - l.ts < LOCK_TTL_MS; };
    function acquireLock(key) {
        const now = Date.now();
        const held = readLock(key);
        if (held && held.tab !== TAB_ID && now - held.ts < LOCK_TTL_MS) return false;
        try { localStorage.setItem(key, JSON.stringify({ ts: now, tab: TAB_ID })); } catch (e) { return false; }
        return ownsLock(key);
    }
    const refreshLock = (key) => { if (ownsLock(key)) { try { localStorage.setItem(key, JSON.stringify({ ts: Date.now(), tab: TAB_ID })); } catch (e) {} } };
    const releaseLock = (key) => { const l = readLock(key); if (l && l.tab === TAB_ID) { try { localStorage.removeItem(key); } catch (e) {} } };

    const timers = {};
    function scheduleNext(name, fn, ms, minMs, maxMs) {
        const delay = Math.max(minMs, Math.min(ms || maxMs, maxMs));
        if (timers[name]) clearTimeout(timers[name]);
        timers[name] = setTimeout(fn, delay);
    }

    function findKickQueryClient() {
        try {
            for (const el of document.querySelectorAll('body *')) {
                const k = Object.keys(el).find((x) => x.startsWith('__reactFiber$') || x.startsWith('__reactInternalInstance$'));
                let f = k ? el[k] : null, d = 0;
                while (f && d < 80) {
                    const mp = f.memoizedProps;
                    if (mp && mp.client && typeof mp.client.getQueryCache === 'function' && typeof mp.client.invalidateQueries === 'function') return mp.client;
                    f = f.return; d++;
                }
            }
        } catch (e) {}
        return null;
    }
    function refreshRewardUI() {
        try {
            const qc = findKickQueryClient();
            if (qc) {
                const key = ['Gamification', 'getChallenges'];
                try { qc.invalidateQueries({ queryKey: key }); }
                catch (e) { try { qc.invalidateQueries(key); } catch (e2) {} }
                return;
            }
        } catch (e) {}
        try {
            window.dispatchEvent(new Event('focus'));
            document.dispatchEvent(new Event('visibilitychange'));
        } catch (e) {}
    }

    // --- ALL CHALLENGES (Daily, Weekly, Event, Future) ---
    const C_STATE = 'psKickChallengesState';
    const C_LOCK  = 'psKickChallengesLock';
    const C_POLL_ACTIVE_MS   = 60_000;
    const C_POLL_ALL_DONE_MS = 10 * 60_000; // Re-check every 10 min in case a new event drops
    const C_CLAIM_JITTER_MS  = 15_000;
    const C_ERROR_BACKOFF_MS = 15 * 60_000;
    let challengesRunning = false;
    let startupRetries = 15;

    const challengesSchedule = (ms) => scheduleNext('challenges', challengesCycle, ms, 1000, 60 * 60_000);

    function extractRewardImage(ch) {
        try {
            const w = ch && (ch.winner || ch.reward || (ch.data && (ch.data.winner || ch.data.reward)));
            if (!w) return null;
            return w.card_url || w.image_url || w.thumbnail_url || null;
        } catch (e) {
            return null;
        }
    }

    const EMPTY_UUID = '00000000-0000-0000-0000-000000000000';
    const emoteNameById = new Map();
    const collectibleEmoteByKey = new Map();
    let emotesFetchedAt = 0;
    const rewardMetaById = new Map();
    const challengeRewardsFetchedAt = new Map();
    let inventoryFetchedAt = 0;
    let cachedStreak = null;
    let streakFetchedAt = 0;
    const RESERVED_PATHS = new Set(['categories', 'browse', 'events', 'drops', 'following', 'search', 'settings', 'dashboard', 'transactions', 'subscriptions', 'rewards-hub']);

    async function ensureStreak(force = false) {
        try {
            const now = Date.now();
            if (!force && streakFetchedAt > 0 && now - streakFetchedAt < 10 * 60_000) {
                return cachedStreak;
            }
            streakFetchedAt = now;
            const r = await apiGet(EP_STREAK);
            if (!r.ok) return cachedStreak;
            const j = await r.json();
            const val = j && j.data && typeof j.data.current_streak === 'number'
                ? j.data.current_streak
                : null;
            if (val !== null) cachedStreak = val;
        } catch (e) {}
        return cachedStreak;
    }

    function normalizeEmoteKey(str) {
        return String(str || '')
            .replace(/^collectibles/i, '')
            .replace(/[^a-z0-9]/gi, '')
            .toLowerCase();
    }

    function getWinnerObject(ch) {
        return ch && (ch.winner || ch.reward || (ch.data && (ch.data.winner || ch.data.reward))) || null;
    }

    function extractWinnerId(ch) {
        try {
            const w = getWinnerObject(ch);
            if (!w || !w.id) return null;
            const id = String(w.id).trim();
            return id && id !== EMPTY_UUID ? id : null;
        } catch (e) {
            return null;
        }
    }

    function hasWatchTimeXp(ch) {
        if (!ch) return false;
        if (ch.consolation && typeof ch.consolation === 'object') return true;
        const w = getWinnerObject(ch);
        return !!(w && w.watch_time && typeof w.watch_time === 'object');
    }

    function extractEmoteId(ch) {
        try {
            const w = getWinnerObject(ch);
            if (!w) return null;
            const url = w.thumbnail_url || w.image_url || '';
            const m = typeof url === 'string' ? url.match(/\/emotes\/(\d+)/) : null;
            return m ? m[1] : null;
        } catch (e) {
            return null;
        }
    }

    async function ensureRewardMetadata(list) {
        try {
            const now = Date.now();
            const needMeta = list.filter((ch) => {
                if (!ch || ch.status !== 'claimed' || hasWatchTimeXp(ch)) return false;
                if (extractEmoteId(ch)) return false;
                const wid = extractWinnerId(ch);
                return !!(wid && !rewardMetaById.has(wid));
            });
            if (needMeta.length === 0) return;

            for (const ch of needMeta) {
                if (!ch.id) continue;
                const last = challengeRewardsFetchedAt.get(ch.id) || 0;
                if (now - last < 5 * 60_000) continue;
                challengeRewardsFetchedAt.set(ch.id, now);
                try {
                    const r = await apiGet(EP_CH_REWARDS(ch.id));
                    if (!r.ok) continue;
                    const j = await r.json();
                    const items = Array.isArray(j) ? j : (j && Array.isArray(j.data) ? j.data : []);
                    for (const item of items) {
                        if (!item || !item.id) continue;
                        const label = item.display_label || item.name || item.title;
                        if (typeof label === 'string' && label.trim()) {
                            rewardMetaById.set(String(item.id), {
                                label: label.trim(),
                                type: typeof item.type === 'string' ? item.type : null
                            });
                        }
                    }
                } catch (e) {}
            }

            const stillMissing = needMeta.some((ch) => {
                const wid = extractWinnerId(ch);
                return wid && !rewardMetaById.has(wid);
            });
            if (stillMissing && now - inventoryFetchedAt >= 60_000) {
                inventoryFetchedAt = now;
                try {
                    const r = await apiGet(EP_REWARDS_INV);
                    if (!r.ok) return;
                    const j = await r.json();
                    const items = (j && j.data && Array.isArray(j.data.rewards))
                        ? j.data.rewards
                        : (Array.isArray(j && j.data) ? j.data : []);
                    for (const item of items) {
                        if (!item) continue;
                        const key = item.reward_id || item.id;
                        const label = item.display_label || item.name || item.title;
                        if (key && typeof label === 'string' && label.trim()) {
                            rewardMetaById.set(String(key), {
                                label: label.trim(),
                                type: typeof item.type === 'string' ? item.type : null
                            });
                        }
                    }
                } catch (e) {}
            }
        } catch (e) {}
    }

    async function ensureEmoteNames(list) {
        try {
            const missing = list.some((ch) => {
                const id = extractEmoteId(ch);
                if (id && !emoteNameById.has(id)) return true;
                const wid = extractWinnerId(ch);
                const meta = wid ? rewardMetaById.get(wid) : null;
                if (meta && meta.type === 'emote' && meta.label) {
                    const k = normalizeEmoteKey(meta.label);
                    if (k && !collectibleEmoteByKey.has(k)) return true;
                }
                return false;
            });
            if (!missing) return;
            if (Date.now() - emotesFetchedAt < 60_000) return;
            emotesFetchedAt = Date.now();

            const seg = (location.pathname.split('/').filter(Boolean)[0] || '').toLowerCase();
            const slug = seg && !RESERVED_PATHS.has(seg) ? seg : 'kick';
            const r = await apiGet(`https://kick.com/emotes/${encodeURIComponent(slug)}`);
            if (!r.ok) return;
            const groups = await r.json();
            if (!Array.isArray(groups)) return;
            for (const g of groups) {
                if (!g || !Array.isArray(g.emotes)) continue;
                const isCollectibles = /^collectibles$/i.test(String(g.id || g.name || ''));
                for (const em of g.emotes) {
                    if (em && em.id && em.name) {
                        const emName = String(em.name);
                        emoteNameById.set(String(em.id), emName);
                        if (isCollectibles || /^collectibles/i.test(emName)) {
                            const k = normalizeEmoteKey(emName);
                            if (k) collectibleEmoteByKey.set(k, emName);
                        }
                    }
                }
            }
        } catch (e) {}
    }

    function extractRewardName(ch) {
        try {
            const emoteId = extractEmoteId(ch);
            if (emoteId && emoteNameById.has(emoteId)) {
                return emoteNameById.get(emoteId);
            }
            const wid = extractWinnerId(ch);
            const meta = wid ? rewardMetaById.get(wid) : null;
            if (meta && meta.label) {
                if (meta.type === 'emote') {
                    const k = normalizeEmoteKey(meta.label);
                    if (k && collectibleEmoteByKey.has(k)) {
                        return collectibleEmoteByKey.get(k);
                    }
                }
                return meta.label;
            }
            const w = getWinnerObject(ch);
            if (!w) return null;
            const direct = w.display_label || w.name || w.title || w.emote_name;
            if (typeof direct === 'string' && direct.trim()) return direct.trim();
            if (typeof w.card_url === 'string') {
                const m = w.card_url.match(/\/cards\/([^/_]+)_/i);
                if (m && m[1] && !/^[0-9a-f-]{16,}$/i.test(m[1])) {
                    return /^collectibles/i.test(m[1]) ? m[1] : `collectibles${m[1]}`;
                }
            }
            return null;
        } catch (e) {
            return null;
        }
    }

    function extractRewardLabel(ch) {
        try {
            const wid = extractWinnerId(ch);
            const meta = wid ? rewardMetaById.get(wid) : null;
            if (meta && meta.label) return meta.label;
            return extractRewardName(ch);
        } catch (e) {
            return null;
        }
    }

    function normalizeChallenges(list) {
        return list
            .filter((ch) => ch && ch.id)
            .map((ch) => {
                const cond = ch.condition || {};
                const progress = typeof cond.progress === 'number' ? cond.progress : 0;
                const threshold = typeof cond.threshold === 'number' ? cond.threshold : 0;
                const remaining = Math.max(0, threshold - progress);
                const rawEnds = ch.window && ch.window.ends_at;
                const parsedEnds = rawEnds ? Date.parse(rawEnds) : NaN;
                const endsAt = Number.isFinite(parsedEnds) ? parsedEnds : null;

                const wtSource = (ch.consolation && typeof ch.consolation === 'object')
                    ? { data: ch.consolation, isDuplicate: true }
                    : (ch.winner && ch.winner.watch_time && typeof ch.winner.watch_time === 'object')
                        ? { data: ch.winner.watch_time, isDuplicate: false }
                        : null;

                let consolation = null;
                if (wtSource) {
                    const badge = wtSource.data.next_level_badge || null;
                    consolation = {
                        watchTimeMinutes: typeof wtSource.data.watch_time_minutes === 'number' ? wtSource.data.watch_time_minutes : null,
                        nextLevel: badge && badge.metadata && typeof badge.metadata.level === 'number' ? badge.metadata.level : null,
                        badgeImage: badge ? (badge.image_url || badge.animated_image_url || null) : null,
                        isDuplicate: wtSource.isDuplicate
                    };
                }

                return {
                    id: ch.id,
                    name: ch.name || 'Reward',
                    status: ch.status || 'in_progress',
                    progress: progress,
                    threshold: threshold,
                    remaining: remaining,
                    endsAt: endsAt,
                    image: extractRewardImage(ch),
                    rewardName: extractRewardName(ch),
                    rewardLabel: extractRewardLabel(ch),
                    consolation: consolation
                };
            });
    }

    function computeNextResetAt(normalized) {
        const now = Date.now();
        let earliest = null;
        for (const c of normalized) {
            if (typeof c.endsAt === 'number' && c.endsAt > now) {
                if (earliest === null || c.endsAt < earliest) {
                    earliest = c.endsAt;
                }
            }
        }
        return earliest;
    }

    function buildTooltip(normalized) {
        const lines = normalized.map((c) => {
            if (c.status === 'claimed') return `${c.name}: ✔ Claimed`;
            if (c.status === 'claimable') return `${c.name}: Ready!`;
            return `${c.name}: ${formatTooltipMinutes(c.remaining)} left`;
        });
        return `${EXT_NAME}\n${lines.join('\n')}`;
    }

    function publishChallengesUI(normalized) {
        if (!normalized.length) {
            updateBadge('loading', '', []);
            return;
        }

        const nextResetAt = computeNextResetAt(normalized);
        const tooltip = buildTooltip(normalized);

        const claimable = normalized.filter((c) => c.status === 'claimable');
        if (claimable.length > 0) {
            updateBadge('ready', '', normalized, tooltip, nextResetAt, cachedStreak);
            return;
        }

        const inProgress = normalized.filter((c) => c.status !== 'claimed' && c.remaining > 0);
        if (inProgress.length > 0) {
            const maxRemaining = Math.max(...inProgress.map((c) => c.remaining));
            updateBadge('progress', maxRemaining, normalized, tooltip, nextResetAt, cachedStreak);
            return;
        }

        updateBadge('claimed', '', normalized, tooltip, nextResetAt, cachedStreak);
    }

    async function fetchChallengesList() {
        const r = await apiGet(EP_CHALLENGES);
        if (!r.ok) throw new Error('challenges HTTP ' + r.status);
        const j = await r.json();
        const list = Array.isArray(j) ? j : (j && (j.data || j.challenges)) || [];
        return Array.isArray(list) ? list : [];
    }

    async function challengesCycle() {
        if (challengesRunning) return;
        if (inBackoff(C_STATE)) return challengesSchedule(C_POLL_ACTIVE_MS);

        if (!loggedIn()) {
            if (startupRetries > 0) {
                startupRetries--;
                updateBadge('loading');
                return challengesSchedule(1000);
            }
            updateBadge('logged_out');
            return challengesSchedule(C_POLL_ACTIVE_MS);
        }

        if (!acquireLock(C_LOCK)) return challengesSchedule(C_POLL_ACTIVE_MS);

        challengesRunning = true;
        try {
            let list = await fetchChallengesList();

            if (!list.length) {
                if (startupRetries > 0) {
                    startupRetries--;
                    updateBadge('loading');
                    return challengesSchedule(1000);
                }
                updateBadge('error');
                return challengesSchedule(C_POLL_ACTIVE_MS);
            }

            startupRetries = 0;
            await ensureRewardMetadata(list);
            await ensureEmoteNames(list);
            await ensureStreak(false);
            let normalized = normalizeChallenges(list);
            publishChallengesUI(normalized);

            const claimable = list.filter((c) => c && c.status === 'claimable' && c.id);
            if (claimable.length > 0) {
                let anyClaimed = false;

                for (const ch of claimable) {
                    const jitter = Math.floor(Math.random() * C_CLAIM_JITTER_MS);
                    refreshLock(C_LOCK);
                    await new Promise((res) => setTimeout(res, jitter));

                    if (!ownsLock(C_LOCK)) break;
                    refreshLock(C_LOCK);

                    try {
                        const cr = await apiPost(EP_CH_CLAIM(ch.id));
                        if (cr.ok) {
                            anyClaimed = true;
                            log(`[challenges] Claimed: "${ch.name}" (${ch.id})`);
                        } else {
                            log(`[challenges] Claim HTTP ${cr.status} for "${ch.name}"`);
                        }
                    } catch (e) {
                        log(`[challenges] Claim error for "${ch.name}"`, e);
                    }
                }

                if (anyClaimed) {
                    writeState(C_STATE, { backoffUntil: 0, lastClaimAt: Date.now() });
                    try {
                        list = await fetchChallengesList();
                        await ensureRewardMetadata(list);
                        await ensureEmoteNames(list);
                        await ensureStreak(true);
                        normalized = normalizeChallenges(list);
                        publishChallengesUI(normalized);
                    } catch (e) {}
                    refreshRewardUI();
                }
            }

            const hasActive = normalized.some((c) => c.status !== 'claimed');
            return challengesSchedule(hasActive ? C_POLL_ACTIVE_MS : C_POLL_ALL_DONE_MS);
        } catch (e) {
            if (startupRetries > 0) {
                startupRetries--;
                updateBadge('loading');
                return challengesSchedule(1000);
            }
            updateBadge('error');
            setBackoff(C_STATE, C_ERROR_BACKOFF_MS);
            return challengesSchedule(C_ERROR_BACKOFF_MS);
        } finally {
            challengesRunning = false;
            releaseLock(C_LOCK);
        }
    }

    // --- DROPS ---
    const DR_STATE = 'psKickDrops';
    const DR_LOCK  = 'psKickDropsLock';
    const DR_POLL_ACTIVE_MS = 60_000;
    const DR_POLL_IDLE_MS   = 5 * 60_000;
    const DR_ERROR_BACKOFF_MS = 30 * 60_000;
    let dropsRunning = false;

    const dropsSchedule = (ms) => scheduleNext('drops', dropsCycle, ms, 1000, 6 * 60 * 60_000);
    const isActiveCampaign = (c) => c && c.status !== 'expired' && c.status !== 'ended';
    const rewardEarned = (c, rw) =>
        rw && !rw.claimed &&
        ((typeof rw.required_units === 'number' && (c.progress_units || 0) >= rw.required_units) || rw.progress >= 1);

    const dropCampaignMetaById = new Map();
    let dropCampaignsFetchedAt = 0;

    function extractDropCategory(c) {
        if (!c) return null;
        if (c.category && typeof c.category.name === 'string' && c.category.name.trim()) {
            return c.category.name.trim();
        }
        if (typeof c.category_name === 'string' && c.category_name.trim()) {
            return c.category_name.trim();
        }
        if (c.game && typeof c.game.name === 'string' && c.game.name.trim()) {
            return c.game.name.trim();
        }
        return null;
    }

    function extractDropUrl(c) {
        if (!c) return null;
        if (typeof c.url === 'string' && /^https:\/\/kick\.com\//i.test(c.url)) {
            return c.url;
        }
        if (c.category && typeof c.category.slug === 'string' && c.category.slug.trim()) {
            return `https://kick.com/category/${encodeURIComponent(c.category.slug.trim())}/drops`;
        }
        return null;
    }

    function campaignHasActivity(c) {
        if (!c || !c.id) return false;
        const progressUnits = typeof c.progress_units === 'number' ? c.progress_units : 0;
        const rawRewards = Array.isArray(c.rewards) ? c.rewards : [];
        if (rawRewards.length === 0) return false;
        if (progressUnits > 0) return true;
        return rawRewards.some((rw) => rw && (rw.claimed || (typeof rw.progress === 'number' && rw.progress > 0)));
    }

    async function ensureDropCampaignMeta(activeCampaigns) {
        try {
            const needMeta = activeCampaigns.some((c) => {
                if (!campaignHasActivity(c)) return false;
                if (extractDropCategory(c)) return false;
                return !dropCampaignMetaById.has(String(c.id));
            });
            if (!needMeta) return;
            const now = Date.now();
            if (now - dropCampaignsFetchedAt < 10 * 60_000) return;
            dropCampaignsFetchedAt = now;

            const r = await apiGet(EP_DROPS_CAMPAIGNS);
            if (!r.ok) return;
            const j = await r.json();
            const items = Array.isArray(j) ? j : (j && Array.isArray(j.data) ? j.data : []);
            for (const item of items) {
                if (!item || !item.id) continue;
                const categoryName = extractDropCategory(item);
                const url = extractDropUrl(item);
                if (categoryName || url) {
                    dropCampaignMetaById.set(String(item.id), { categoryName, url });
                }
            }
        } catch (e) {}
    }

    function normalizeDrops(activeCampaigns) {
        const result = [];
        for (const c of activeCampaigns) {
            if (!c || !c.id) continue;
            const progressUnits = typeof c.progress_units === 'number' ? c.progress_units : 0;
            const rawRewards = Array.isArray(c.rewards) ? c.rewards : [];
            const rewards = rawRewards
                .filter((rw) => rw && rw.id)
                .map((rw) => {
                    const requiredUnits = typeof rw.required_units === 'number' ? rw.required_units : null;
                    let pct = 0;
                    if (rw.claimed) {
                        pct = 100;
                    } else if (typeof rw.progress === 'number') {
                        pct = Math.max(0, Math.min(100, Math.round((rw.progress <= 1 ? rw.progress * 100 : rw.progress))));
                    } else if (requiredUnits && requiredUnits > 0) {
                        pct = Math.max(0, Math.min(100, Math.round((progressUnits / requiredUnits) * 100)));
                    }
                    const remaining = (!rw.claimed && requiredUnits && requiredUnits > 0)
                        ? Math.max(0, requiredUnits - progressUnits)
                        : null;
                    return {
                        id: rw.id,
                        name: rw.name || 'Drop',
                        claimed: !!rw.claimed,
                        pct: pct,
                        remaining: remaining,
                        image: rw.image_url || rw.thumbnail_url || null
                    };
                });

            const hasActivity = progressUnits > 0 || rewards.some((r) => r.claimed || r.pct > 0);
            if (!hasActivity || rewards.length === 0) continue;

            const meta = dropCampaignMetaById.get(String(c.id)) || null;
            result.push({
                id: c.id,
                name: c.name || 'Stream Drop',
                category: extractDropCategory(c) || (meta && meta.categoryName) || null,
                url: extractDropUrl(c) || (meta && meta.url) || null,
                progressUnits: progressUnits,
                rewards: rewards
            });
        }
        return result;
    }

    async function dropsCycle() {
        if (dropsRunning) return;
        if (inBackoff(DR_STATE)) return dropsSchedule(DR_POLL_IDLE_MS);
        if (!loggedIn())         return dropsSchedule(DR_POLL_IDLE_MS);
        if (!acquireLock(DR_LOCK)) return dropsSchedule(DR_POLL_ACTIVE_MS);

        dropsRunning = true;
        try {
            const r = await apiGet(EP_DROPS);
            if (!r.ok) throw new Error('drops HTTP ' + r.status);
            const j = await r.json();
            const campaigns = (j && j.data) || [];
            let active = campaigns.filter(isActiveCampaign);

            let anyClaimed = false;

            for (const c of active) {
                for (const rw of (c.rewards || [])) {
                    if (rw.claimed) continue;
                    if (!rewardEarned(c, rw)) continue;
                    refreshLock(DR_LOCK);
                    try {
                        const cr = await apiPost(EP_DROPS_CLAIM, { reward_id: rw.id, campaign_id: c.id });
                        if (cr.ok) {
                            anyClaimed = true;
                            rw.claimed = true;
                            log(`[drops] Claimed: "${rw.name}"`);
                        }
                    } catch (e) {}
                }
            }

            if (anyClaimed) {
                writeState(DR_STATE, { backoffUntil: 0 });
                try {
                    const r2 = await apiGet(EP_DROPS);
                    if (r2.ok) {
                        const j2 = await r2.json();
                        active = ((j2 && j2.data) || []).filter(isActiveCampaign);
                    }
                } catch (e) {}
            }

            await ensureDropCampaignMeta(active);
            publishDrops(normalizeDrops(active));
            return dropsSchedule(active.length ? DR_POLL_ACTIVE_MS : DR_POLL_IDLE_MS);
        } catch (e) {
            setBackoff(DR_STATE, DR_ERROR_BACKOFF_MS);
            return dropsSchedule(DR_ERROR_BACKOFF_MS);
        } finally {
            dropsRunning = false;
            releaseLock(DR_LOCK);
        }
    }

    function start() {
        challengesSchedule(1000);
        dropsSchedule(6000 + Math.floor(Math.random() * 4000));
    }

    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start);
})();
