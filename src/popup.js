const REWARDS_HUB_URL = 'https://kick.com/rewards-hub';
const KICK_HOME_URL = 'https://kick.com/';

const I18N = {
    cs: {
        openKick: 'Otevři Kick.com a přihlas se pro spuštění.',
        loggedOut: 'Přihlas se na Kick.com pro sledování a sběr odměn.',
        newRewards: 'Nové odměny k dispozici – otevři Kick.com',
        apiError: 'Chyba komunikace s Kick API.',
        checking: 'Kontroluji stav...',
        claimed: '✔ Vyzvednuto',
        ready: 'Odměna připravena! Vyzvedávám...',
        dupWatchTime: 'Duplikát převeden na čas sledování',
        bonusWatchTime: 'Bonusové XP za sledování',
        leftFmt: (dur) => `Zbývá ${dur}`,
        resetIn: (dur) => `Reset za ${dur}`,
        openHub: 'Otevřít Rewards Hub',
        openKickBtn: 'Otevřít Kick.com',
        hubShort: 'Rewards Hub ↗',
        dropsTitle: 'Stream Dropy',
        streak: (d) => `🔥 ${d} d`,
        copyBtn: 'Kopírovat odměnu',
        copied: '✔ Zkopírováno!',
        xpMsg: (dur) => `Pomocí doplňku KickLoot jsem právě získal +${dur} XP na Kicku! 🎁`,
        itemMsg: (name) => `Pomocí doplňku KickLoot jsem právě získal odměnu ${name} na Kicku! 🎁`,
        genericMsg: (chName) => `Pomocí doplňku KickLoot jsem právě získal novou odměnu (${chName}) na Kicku! 🎁`
    },
    sk: {
        openKick: 'Otvor Kick.com a prihlás sa pre spustenie.',
        loggedOut: 'Prihlás sa na Kick.com pre sledovanie a zber odmien.',
        newRewards: 'Nové odmeny k dispozícii – otvor Kick.com',
        apiError: 'Chyba komunikácie s Kick API.',
        checking: 'Kontrolujem stav...',
        claimed: '✔ Vyzdvihnuté',
        ready: 'Odmena pripravená! Vyzdvihujem...',
        dupWatchTime: 'Duplikát prevedený na čas sledovania',
        bonusWatchTime: 'Bonusové XP za sledovanie',
        leftFmt: (dur) => `Zostáva ${dur}`,
        resetIn: (dur) => `Reset za ${dur}`,
        openHub: 'Otvoriť Rewards Hub',
        openKickBtn: 'Otvoriť Kick.com',
        hubShort: 'Rewards Hub ↗',
        dropsTitle: 'Stream Dropy',
        streak: (d) => `🔥 ${d} d`,
        copyBtn: 'Kopírovať odmenu',
        copied: '✔ Skopírované!',
        xpMsg: (dur) => `Pomocou doplnku KickLoot som práve získal +${dur} XP na Kicku! 🎁`,
        itemMsg: (name) => `Pomocou doplnku KickLoot som práve získal odmenu ${name} na Kicku! 🎁`,
        genericMsg: (chName) => `Pomocou doplnku KickLoot som práve získal novú odmenu (${chName}) na Kicku! 🎁`
    },
    en: {
        openKick: 'Open Kick.com and log in to initialize.',
        loggedOut: 'Log in to Kick.com to track and claim rewards.',
        newRewards: 'New rewards available – open Kick.com',
        apiError: 'Error communicating with Kick API.',
        checking: 'Checking status...',
        claimed: '✔ Claimed',
        ready: 'Reward Ready! Claiming...',
        dupWatchTime: 'Duplicate converted to watch time',
        bonusWatchTime: 'Bonus watch time XP',
        leftFmt: (dur) => `${dur} left`,
        resetIn: (dur) => `Resets in ${dur}`,
        openHub: 'Open Rewards Hub',
        openKickBtn: 'Open Kick.com',
        hubShort: 'Rewards Hub ↗',
        dropsTitle: 'Stream Drops',
        streak: (d) => `🔥 ${d}d`,
        copyBtn: 'Copy reward',
        copied: '✔ Copied!',
        xpMsg: (dur) => `I just got +${dur} XP on Kick using the KickLoot extension! 🎁`,
        itemMsg: (name) => `I just claimed ${name} on Kick using the KickLoot extension! 🎁`,
        genericMsg: (chName) => `I just claimed a new reward (${chName}) on Kick using the KickLoot extension! 🎁`
    },
    es: {
        openKick: 'Abre Kick.com e inicia sesión para comenzar.',
        loggedOut: 'Inicia sesión en Kick.com para seguir y reclamar recompensas.',
        newRewards: 'Nuevas recompensas disponibles – abre Kick.com',
        apiError: 'Error al comunicarse con la API de Kick.',
        checking: 'Comprobando estado...',
        claimed: '✔ Reclamado',
        ready: '¡Recompensa lista! Reclamando...',
        dupWatchTime: 'Duplicado convertido en tiempo de visualización',
        bonusWatchTime: 'XP extra por tiempo de visualización',
        leftFmt: (dur) => `Quedan ${dur}`,
        resetIn: (dur) => `Reinicio en ${dur}`,
        openHub: 'Abrir Rewards Hub',
        openKickBtn: 'Abrir Kick.com',
        hubShort: 'Rewards Hub ↗',
        dropsTitle: 'Stream Drops',
        streak: (d) => `🔥 ${d}d`,
        copyBtn: 'Copiar recompensa',
        copied: '✔ ¡Copiado!',
        xpMsg: (dur) => `¡Acabo de conseguir +${dur} de XP en Kick usando la extensión KickLoot! 🎁`,
        itemMsg: (name) => `¡Acabo de reclamar ${name} en Kick usando la extensión KickLoot! 🎁`,
        genericMsg: (chName) => `¡Acabo de reclamar una nueva recompensa (${chName}) en Kick usando la extensión KickLoot! 🎁`
    },
    pt: {
        openKick: 'Abra Kick.com e faça login para iniciar.',
        loggedOut: 'Faça login no Kick.com para acompanhar e resgatar recompensas.',
        newRewards: 'Novas recompensas disponíveis – abra Kick.com',
        apiError: 'Erro ao comunicar com a API do Kick.',
        checking: 'Verificando status...',
        claimed: '✔ Resgatado',
        ready: 'Recompensa pronta! Resgatando...',
        dupWatchTime: 'Duplicado convertido em tempo de visualização',
        bonusWatchTime: 'XP bônus de tempo assistido',
        leftFmt: (dur) => `Faltam ${dur}`,
        resetIn: (dur) => `Reinicia em ${dur}`,
        openHub: 'Abrir Rewards Hub',
        openKickBtn: 'Abrir Kick.com',
        hubShort: 'Rewards Hub ↗',
        dropsTitle: 'Stream Drops',
        streak: (d) => `🔥 ${d}d`,
        copyBtn: 'Copiar recompensa',
        copied: '✔ Copiado!',
        xpMsg: (dur) => `Acabei de ganhar +${dur} de XP no Kick usando a extensão KickLoot! 🎁`,
        itemMsg: (name) => `Acabei de resgatar ${name} no Kick usando a extensão KickLoot! 🎁`,
        genericMsg: (chName) => `Acabei de resgatar uma nova recompensa (${chName}) no Kick usando a extensão KickLoot! 🎁`
    },
    de: {
        openKick: 'Öffne Kick.com und melde dich an, um zu starten.',
        loggedOut: 'Melde dich auf Kick.com an, um Belohnungen zu verfolgen.',
        newRewards: 'Neue Belohnungen verfügbar – öffne Kick.com',
        apiError: 'Fehler bei der Kommunikation mit der Kick-API.',
        checking: 'Status wird geprüft...',
        claimed: '✔ Abgeholt',
        ready: 'Belohnung bereit! Wird abgeholt...',
        dupWatchTime: 'Duplikat in Watch-Time umgewandelt',
        bonusWatchTime: 'Bonus-Watch-Time-XP',
        leftFmt: (dur) => `Noch ${dur}`,
        resetIn: (dur) => `Reset in ${dur}`,
        openHub: 'Rewards Hub öffnen',
        openKickBtn: 'Kick.com öffnen',
        hubShort: 'Rewards Hub ↗',
        dropsTitle: 'Stream Drops',
        streak: (d) => `🔥 ${d}T`,
        copyBtn: 'Belohnung kopieren',
        copied: '✔ Kopiert!',
        xpMsg: (dur) => `Ich habe gerade +${dur} XP auf Kick mit der KickLoot-Erweiterung erhalten! 🎁`,
        itemMsg: (name) => `Ich habe gerade ${name} auf Kick mit der KickLoot-Erweiterung erhalten! 🎁`,
        genericMsg: (chName) => `Ich habe gerade eine neue Belohnung (${chName}) auf Kick mit der KickLoot-Erweiterung erhalten! 🎁`
    },
    fr: {
        openKick: 'Ouvrez Kick.com et connectez-vous pour démarrer.',
        loggedOut: 'Connectez-vous sur Kick.com pour suivre et récupérer vos récompenses.',
        newRewards: 'Nouvelles récompenses disponibles – ouvrez Kick.com',
        apiError: "Erreur de communication avec l'API Kick.",
        checking: 'Vérification du statut...',
        claimed: '✔ Récupéré',
        ready: 'Récompense prête ! Récupération...',
        dupWatchTime: 'Doublon converti en temps de visionnage',
        bonusWatchTime: 'XP bonus de visionnage',
        leftFmt: (dur) => `${dur} restants`,
        resetIn: (dur) => `Reset dans ${dur}`,
        openHub: 'Ouvrir Rewards Hub',
        openKickBtn: 'Ouvrir Kick.com',
        hubShort: 'Rewards Hub ↗',
        dropsTitle: 'Stream Drops',
        streak: (d) => `🔥 ${d}j`,
        copyBtn: 'Copier la récompense',
        copied: '✔ Copié !',
        xpMsg: (dur) => `Je viens de gagner +${dur} d'XP sur Kick grâce à l'extension KickLoot ! 🎁`,
        itemMsg: (name) => `Je viens de récupérer ${name} sur Kick grâce à l'extension KickLoot ! 🎁`,
        genericMsg: (chName) => `Je viens de récupérer une nouvelle récompense (${chName}) sur Kick grâce à l'extension KickLoot ! 🎁`
    },
    pl: {
        openKick: 'Otwórz Kick.com i zaloguj się, aby rozpocząć.',
        loggedOut: 'Zaloguj się na Kick.com, aby śledzić i odbierać nagrody.',
        newRewards: 'Nowe nagrody dostępne – otwórz Kick.com',
        apiError: 'Błąd komunikacji z API Kick.',
        checking: 'Sprawdzanie statusu...',
        claimed: '✔ Odebrano',
        ready: 'Nagroda gotowa! Odbieranie...',
        dupWatchTime: 'Duplikat zamieniony na czas oglądania',
        bonusWatchTime: 'Bonusowe XP za oglądanie',
        leftFmt: (dur) => `Pozostało ${dur}`,
        resetIn: (dur) => `Reset za ${dur}`,
        openHub: 'Otwórz Rewards Hub',
        openKickBtn: 'Otwórz Kick.com',
        hubShort: 'Rewards Hub ↗',
        dropsTitle: 'Stream Dropy',
        streak: (d) => `🔥 ${d}d`,
        copyBtn: 'Kopiuj nagrodę',
        copied: '✔ Skopiowano!',
        xpMsg: (dur) => `Właśnie zdobyłem +${dur} XP na Kick dzięki wtyczce KickLoot! 🎁`,
        itemMsg: (name) => `Właśnie odebrałem nagrodę ${name} na Kick dzięki wtyczce KickLoot! 🎁`,
        genericMsg: (chName) => `Właśnie odebrałem nową nagrodę (${chName}) na Kick dzięki wtyczce KickLoot! 🎁`
    },
    ru: {
        openKick: 'Откройте Kick.com и войдите в аккаунт для запуска.',
        loggedOut: 'Войдите на Kick.com для отслеживания и сбора наград.',
        newRewards: 'Доступны новые награды – откройте Kick.com',
        apiError: 'Ошибка связи с Kick API.',
        checking: 'Проверка статуса...',
        claimed: '✔ Получено',
        ready: 'Награда готова! Получаем...',
        dupWatchTime: 'Дубликат конвертирован во время просмотра',
        bonusWatchTime: 'Бонусный XP за просмотр',
        leftFmt: (dur) => `Осталось ${dur}`,
        resetIn: (dur) => `Сброс через ${dur}`,
        openHub: 'Открыть Rewards Hub',
        openKickBtn: 'Открыть Kick.com',
        hubShort: 'Rewards Hub ↗',
        dropsTitle: 'Stream Drops',
        streak: (d) => `🔥 ${d}д`,
        copyBtn: 'Копировать награду',
        copied: '✔ Скопировано!',
        xpMsg: (dur) => `Я только что получил +${dur} XP на Kick с помощью расширения KickLoot! 🎁`,
        itemMsg: (name) => `Я только что получил награду ${name} на Kick с помощью расширения KickLoot! 🎁`,
        genericMsg: (chName) => `Я только что получил новую награду (${chName}) на Kick с помощью расширения KickLoot! 🎁`
    },
    tr: {
        openKick: 'Başlatmak için Kick.com adresini açın ve giriş yapın.',
        loggedOut: 'Ödülleri takip etmek ve almak için Kick.com hesabınıza giriş yapın.',
        newRewards: 'Yeni ödüller mevcut – Kick.com adresini açın',
        apiError: 'Kick API ile iletişim hatası.',
        checking: 'Durum kontrol ediliyor...',
        claimed: '✔ Alındı',
        ready: 'Ödül hazır! Alınıyor...',
        dupWatchTime: 'Yinelenen ödül izleme süresine dönüştürüldü',
        bonusWatchTime: 'Bonus izleme süresi XP',
        leftFmt: (dur) => `${dur} kaldı`,
        resetIn: (dur) => `${dur} sonra yenilenir`,
        openHub: 'Rewards Hub Aç',
        openKickBtn: 'Kick.com Aç',
        hubShort: 'Rewards Hub ↗',
        dropsTitle: 'Stream Drops',
        streak: (d) => `🔥 ${d}g`,
        copyBtn: 'Ödülü kopyala',
        copied: '✔ Kopyalandı!',
        xpMsg: (dur) => `KickLoot eklentisiyle Kick'te +${dur} XP kazandım! 🎁`,
        itemMsg: (name) => `KickLoot eklentisiyle Kick'te ${name} ödülünü aldım! 🎁`,
        genericMsg: (chName) => `KickLoot eklentisiyle Kick'te yeni bir ödül (${chName}) aldım! 🎁`
    },
    zh: {
        openKick: '打开 Kick.com 并登录以开始使用。',
        loggedOut: '登录 Kick.com 以追踪并领取奖励。',
        newRewards: '有新奖励可领取 – 请打开 Kick.com',
        apiError: '与 Kick API 通信出错。',
        checking: '正在检查状态...',
        claimed: '✔ 已领取',
        ready: '奖励已就绪！正在领取...',
        dupWatchTime: '重复奖励已转换为观看时长',
        bonusWatchTime: '额外观看时长 XP',
        leftFmt: (dur) => `剩余 ${dur}`,
        resetIn: (dur) => `${dur} 后重置`,
        openHub: '打开 Rewards Hub',
        openKickBtn: '打开 Kick.com',
        hubShort: 'Rewards Hub ↗',
        dropsTitle: '直播掉宝',
        streak: (d) => `🔥 ${d}天`,
        copyBtn: '复制奖励',
        copied: '✔ 已复制！',
        xpMsg: (dur) => `我刚用 KickLoot 浏览器扩展在 Kick 上获得了 +${dur} XP！🎁`,
        itemMsg: (name) => `我刚用 KickLoot 浏览器扩展在 Kick 上领取了奖励 ${name}！🎁`,
        genericMsg: (chName) => `我刚用 KickLoot 浏览器扩展在 Kick 上领取了新奖励（${chName}）！🎁`
    },
    ja: {
        openKick: 'Kick.com を開いてログインしてください。',
        loggedOut: '報酬を追跡・受け取るには Kick.com にログインしてください。',
        newRewards: '新しい報酬があります – Kick.com を開いてください',
        apiError: 'Kick API との通信エラーが発生しました。',
        checking: 'ステータスを確認中...',
        claimed: '✔ 受取済み',
        ready: '報酬の準備完了！受取中...',
        dupWatchTime: '重複報酬を視聴時間に変換',
        bonusWatchTime: 'ボーナス視聴時間 XP',
        leftFmt: (dur) => `残り ${dur}`,
        resetIn: (dur) => `リセットまで ${dur}`,
        openHub: 'Rewards Hub を開く',
        openKickBtn: 'Kick.com を開く',
        hubShort: 'Rewards Hub ↗',
        dropsTitle: 'Stream Drops',
        streak: (d) => `🔥 ${d}日`,
        copyBtn: '報酬をコピー',
        copied: '✔ コピーしました！',
        xpMsg: (dur) => `KickLoot拡張機能を使ってKickで +${dur} XPを獲得しました！🎁`,
        itemMsg: (name) => `KickLoot拡張機能を使ってKickで ${name} を獲得しました！🎁`,
        genericMsg: (chName) => `KickLoot拡張機能を使ってKickで新しい報酬（${chName}）を獲得しました！🎁`
    },
    ko: {
        openKick: '시작하려면 Kick.com을 열고 로그인하세요.',
        loggedOut: '보상을 추적하고 수령하려면 Kick.com에 로그인하세요.',
        newRewards: '새 보상이 준비되었습니다 – Kick.com을 열어주세요',
        apiError: 'Kick API 통신 오류가 발생했습니다.',
        checking: '상태 확인 중...',
        claimed: '✔ 수령 완료',
        ready: '보상 준비 완료! 수령 중...',
        dupWatchTime: '중복 보상이 시청 시간으로 전환됨',
        bonusWatchTime: '보너스 시청 시간 XP',
        leftFmt: (dur) => `${dur} 남음`,
        resetIn: (dur) => `${dur} 후 초기화`,
        openHub: 'Rewards Hub 열기',
        openKickBtn: 'Kick.com 열기',
        hubShort: 'Rewards Hub ↗',
        dropsTitle: 'Stream Drops',
        streak: (d) => `🔥 ${d}일`,
        copyBtn: '보상 복사',
        copied: '✔ 복사됨!',
        xpMsg: (dur) => `KickLoot 확장 프로그램으로 Kick에서 +${dur} XP를 받았어요! 🎁`,
        itemMsg: (name) => `KickLoot 확장 프로그램으로 Kick에서 ${name} 보상을 받았어요! 🎁`,
        genericMsg: (chName) => `KickLoot 확장 프로그램으로 Kick에서 새 보상(${chName})을 받았어요! 🎁`
    }
};

function getLocale() {
    const code = ((navigator.language || 'en').slice(0, 2)).toLowerCase();
    return I18N[code] || I18N.en;
}

function buildShareMessage(ch, t) {
    if (ch.consolation && typeof ch.consolation.watchTimeMinutes === 'number') {
        return t.xpMsg(formatDuration(ch.consolation.watchTimeMinutes));
    }
    if (ch.rewardName) {
        return t.itemMsg(ch.rewardName);
    }
    return t.genericMsg(ch.name || 'Reward');
}

function formatDuration(mins) {
    if (mins < 60) return `${mins}m`;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

function createActionLink(href, label) {
    const a = document.createElement('a');
    a.className = 'action-link';
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = label;
    return a;
}

function renderDropsSection(container, dropsState, t) {
    if (!dropsState || !Array.isArray(dropsState.campaigns) || dropsState.campaigns.length === 0) {
        return;
    }
    if (typeof dropsState.updatedAt === 'number' && Date.now() - dropsState.updatedAt > 24 * 60 * 60_000) {
        return;
    }

    const heading = document.createElement('div');
    heading.className = 'section-title';
    heading.textContent = t.dropsTitle;
    container.appendChild(heading);

    for (const c of dropsState.campaigns) {
        if (!c || !Array.isArray(c.rewards) || c.rewards.length === 0) continue;
        const card = document.createElement('div');
        card.className = 'card';

        const header = document.createElement('div');
        header.className = 'card-header';

        const title = document.createElement('div');
        title.className = 'card-title';
        title.textContent = c.name || 'Stream Drop';
        header.appendChild(title);

        if (c.category) {
            const safeUrl = typeof c.url === 'string' && /^https:\/\/kick\.com\//i.test(c.url) ? c.url : null;
            const catEl = document.createElement(safeUrl ? 'a' : 'span');
            catEl.className = 'drop-category';
            catEl.textContent = c.category;
            catEl.title = c.category;
            if (safeUrl) {
                catEl.href = safeUrl;
                catEl.target = '_blank';
                catEl.rel = 'noopener noreferrer';
            }
            header.appendChild(catEl);
        }

        card.appendChild(header);

        for (const rw of c.rewards) {
            const item = document.createElement('div');
            item.className = 'drop-item';

            const row = document.createElement('div');
            row.className = 'drop-row';

            const nameSpan = document.createElement('span');
            nameSpan.className = 'drop-name';
            nameSpan.textContent = rw.name || 'Drop';
            row.appendChild(nameSpan);

            const statusSpan = document.createElement('span');
            statusSpan.className = rw.claimed ? 'drop-status done' : 'drop-status';
            if (rw.claimed) {
                statusSpan.textContent = '✔';
            } else if (typeof rw.remaining === 'number' && rw.remaining > 0) {
                statusSpan.textContent = `${rw.pct}% · ${formatDuration(rw.remaining)}`;
            } else {
                statusSpan.textContent = `${rw.pct || 0}%`;
            }
            row.appendChild(statusSpan);
            item.appendChild(row);

            if (!rw.claimed) {
                const barBg = document.createElement('div');
                barBg.className = 'bar-bg';
                const barFill = document.createElement('div');
                barFill.className = 'bar-fill';
                barFill.style.width = `${Math.max(0, Math.min(100, rw.pct || 0))}%`;
                barBg.appendChild(barFill);
                item.appendChild(barBg);
            }

            card.appendChild(item);
        }

        container.appendChild(card);
    }
}

function renderFooter(container, nextResetAt, t) {
    const footer = document.createElement('div');
    footer.className = 'footer';

    const left = document.createElement('span');
    if (typeof nextResetAt === 'number' && nextResetAt > Date.now()) {
        const minsLeft = Math.max(1, Math.ceil((nextResetAt - Date.now()) / 60_000));
        left.textContent = t.resetIn(formatDuration(minsLeft));
    }
    footer.appendChild(left);

    const link = document.createElement('a');
    link.className = 'footer-link';
    link.href = REWARDS_HUB_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = t.hubShort;
    footer.appendChild(link);

    container.appendChild(footer);
}

document.addEventListener('DOMContentLoaded', () => {
    const t = getLocale();
    chrome.storage.local.get(['kickLootState', 'kickLootDrops'], (result) => {
        const state = result && result.kickLootState;
        const dropsState = result && result.kickLootDrops;
        const content = document.getElementById('content');
        const streakBadge = document.getElementById('streak-badge');

        content.textContent = '';

        if (!state) {
            const wrap = document.createElement('div');
            wrap.className = 'empty-state';
            const msg = document.createElement('div');
            msg.textContent = t.openKick;
            wrap.appendChild(msg);
            wrap.appendChild(createActionLink(REWARDS_HUB_URL, t.openHub));
            content.appendChild(wrap);
            return;
        }

        const isExpiredReset = state.status !== 'reset' &&
            typeof state.nextResetAt === 'number' &&
            Date.now() >= state.nextResetAt;

        if (state.status === 'reset' || isExpiredReset) {
            if (isExpiredReset) {
                try {
                    chrome.runtime.sendMessage({ type: 'CHECK_RESET' });
                } catch (e) {}
            }
            const wrap = document.createElement('div');
            wrap.className = 'empty-state';
            const resetDiv = document.createElement('div');
            resetDiv.style.color = '#53F700';
            resetDiv.textContent = t.newRewards;
            wrap.appendChild(resetDiv);
            wrap.appendChild(createActionLink(REWARDS_HUB_URL, t.openHub));
            content.appendChild(wrap);
            return;
        }

        if (state.status === 'logged_out') {
            const wrap = document.createElement('div');
            wrap.className = 'empty-state';
            const outDiv = document.createElement('div');
            outDiv.textContent = t.loggedOut;
            wrap.appendChild(outDiv);
            wrap.appendChild(createActionLink(KICK_HOME_URL, t.openKickBtn));
            content.appendChild(wrap);
            return;
        }

        if (state.status === 'error') {
            const wrap = document.createElement('div');
            wrap.className = 'empty-state';
            const errDiv = document.createElement('div');
            errDiv.style.color = '#FF4D4D';
            errDiv.textContent = t.apiError;
            wrap.appendChild(errDiv);
            content.appendChild(wrap);
            return;
        }

        if (streakBadge && typeof state.streak === 'number' && state.streak > 0) {
            streakBadge.textContent = t.streak(state.streak);
            streakBadge.hidden = false;
        }

        const list = Array.isArray(state.challenges) ? state.challenges : [];
        if (list.length === 0) {
            const wrap = document.createElement('div');
            wrap.className = 'empty-state';
            const defaultDiv = document.createElement('div');
            defaultDiv.textContent = state.status === 'loading' ? t.checking : (state.tooltip || t.checking);
            wrap.appendChild(defaultDiv);
            content.appendChild(wrap);
            return;
        }

        for (const ch of list) {
            const card = document.createElement('div');
            card.className = 'card';

            const header = document.createElement('div');
            header.className = 'card-header';

            const title = document.createElement('div');
            title.className = 'card-title';
            title.textContent = ch.name || 'Reward';
            header.appendChild(title);

            if (ch.status === 'claimed') {
                const statusDiv = document.createElement('div');
                statusDiv.className = 'card-claimed';
                statusDiv.textContent = t.claimed;
                header.appendChild(statusDiv);
                card.appendChild(header);

                const body = document.createElement('div');
                body.className = 'card-body';

                if (ch.image && !(ch.consolation && !ch.consolation.isDuplicate)) {
                    const imgContainer = document.createElement('div');
                    imgContainer.className = 'img-container';
                    const img = document.createElement('img');
                    img.className = (ch.consolation && ch.consolation.isDuplicate)
                        ? 'reward-img img-duplicate'
                        : 'reward-img';
                    img.src = ch.image;
                    img.alt = 'Reward Image';
                    imgContainer.appendChild(img);
                    body.appendChild(imgContainer);
                }

                const info = document.createElement('div');
                info.className = 'card-info';

                if (ch.consolation && typeof ch.consolation.watchTimeMinutes === 'number') {
                    const box = document.createElement('div');
                    box.className = 'consolation-box';

                    const textWrap = document.createElement('div');
                    textWrap.className = 'consolation-text-wrap';
                    const mainText = document.createElement('div');
                    mainText.className = 'consolation-text';
                    const levelSuffix = typeof ch.consolation.nextLevel === 'number'
                        ? ` → Lv. ${ch.consolation.nextLevel}`
                        : '';
                    mainText.textContent = `+${formatDuration(ch.consolation.watchTimeMinutes)}${levelSuffix}`;
                    textWrap.appendChild(mainText);

                    const subText = document.createElement('div');
                    subText.className = 'consolation-sub';
                    subText.textContent = ch.consolation.isDuplicate
                        ? t.dupWatchTime
                        : t.bonusWatchTime;
                    textWrap.appendChild(subText);

                    box.appendChild(textWrap);

                    if (ch.consolation.badgeImage) {
                        const badgeImg = document.createElement('img');
                        badgeImg.className = 'consolation-badge';
                        badgeImg.src = ch.consolation.badgeImage;
                        badgeImg.alt = 'Next Level Badge';
                        box.appendChild(badgeImg);
                    }

                    info.appendChild(box);
                }

                const displayRewardName = ch.rewardLabel || ch.rewardName;
                if (displayRewardName && !ch.consolation) {
                    const nameDiv = document.createElement('div');
                    nameDiv.className = 'reward-name';
                    nameDiv.textContent = displayRewardName;
                    info.appendChild(nameDiv);
                }

                const copyBtn = document.createElement('button');
                copyBtn.type = 'button';
                copyBtn.className = 'copy-btn';
                copyBtn.textContent = t.copyBtn;
                copyBtn.addEventListener('click', () => {
                    const msg = buildShareMessage(ch, t);
                    if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText(msg).then(() => {
                            copyBtn.textContent = t.copied;
                            copyBtn.classList.add('copied');
                            setTimeout(() => {
                                copyBtn.textContent = t.copyBtn;
                                copyBtn.classList.remove('copied');
                            }, 1500);
                        }).catch(() => {});
                    }
                });
                info.appendChild(copyBtn);

                body.appendChild(info);
                card.appendChild(body);
            } else if (ch.status === 'claimable') {
                header.className = 'card-header compact';
                const readyDiv = document.createElement('div');
                readyDiv.className = 'card-ready';
                readyDiv.textContent = t.ready;
                header.appendChild(readyDiv);
                card.appendChild(header);
            } else {
                const progText = document.createElement('div');
                progText.className = 'card-progress-text';
                progText.textContent = `${t.leftFmt(formatDuration(ch.remaining))} (${ch.progress}/${ch.threshold}m)`;
                header.appendChild(progText);
                card.appendChild(header);

                const barBg = document.createElement('div');
                barBg.className = 'bar-bg';
                const barFill = document.createElement('div');
                barFill.className = 'bar-fill';
                const pct = ch.threshold > 0 ? Math.min(100, Math.round((ch.progress / ch.threshold) * 100)) : 0;
                barFill.style.width = `${pct}%`;
                barBg.appendChild(barFill);
                card.appendChild(barBg);
            }

            content.appendChild(card);
        }

        renderDropsSection(content, dropsState, t);
        renderFooter(content, state.nextResetAt, t);
    });
});
