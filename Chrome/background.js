const RESET_ALARM_NAME = 'kickloot-reset';
const RESET_TOOLTIP = 'KickLoot: New rewards available – open Kick.com';

async function updateIconDots(challenges) {
    if (!Array.isArray(challenges) || challenges.length === 0) {
        try {
            chrome.action.setIcon({ path: 'icon.png' });
        } catch (e) {}
        return;
    }

    try {
        const res = await fetch(chrome.runtime.getURL('icon.png'));
        const blob = await res.blob();
        const bitmap = await createImageBitmap(blob);

        const size = bitmap.width || 128;
        const canvas = new OffscreenCanvas(size, size);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(bitmap, 0, 0, size, size);

        const isFirefox = typeof navigator !== 'undefined' && /Firefox/i.test(navigator.userAgent);
        const count = challenges.length;
        const maxWidth = size * 0.88;
        const radius = Math.max(4, Math.min(Math.round(size * 0.11), Math.floor(maxWidth / (count * 2.5))));
        const step = radius * 2.4;
        const startX = (size - step * (count - 1)) / 2;
        const y = Math.round(size * (isFirefox ? 0.84 : 0.16));
        const strokeWidth = Math.max(2, Math.round(size * 0.025));

        const padX = radius * 1.35;
        const padY = radius * 1.35;
        const pillX = Math.max(0, startX - padX);
        const pillW = Math.min(size - pillX, step * (count - 1) + padX * 2);
        const pillY = Math.max(0, y - padY);
        const pillH = Math.min(size - pillY, padY * 2);
        const pillR = pillH / 2;

        ctx.beginPath();
        ctx.roundRect(pillX, pillY, pillW, pillH, pillR);
        ctx.fillStyle = 'rgba(20, 21, 25, 0.88)';
        ctx.fill();

        for (let i = 0; i < count; i++) {
            const ch = challenges[i];
            const cx = startX + i * step;
            const isDone = ch && (ch.status === 'claimed' || ch.status === 'claimable');

            ctx.beginPath();
            ctx.arc(cx, y, radius, 0, Math.PI * 2);
            ctx.fillStyle = isDone ? '#53F700' : '#FF5500';
            ctx.fill();
            ctx.lineWidth = strokeWidth;
            ctx.strokeStyle = '#1C1D21';
            ctx.stroke();
        }

        const imageData = ctx.getImageData(0, 0, size, size);
        chrome.action.setIcon({ imageData });
    } catch (e) {
        try {
            chrome.action.setIcon({ path: 'icon.png' });
        } catch (e2) {}
    }
}

function applyResetState() {
    chrome.action.setBadgeText({ text: '?' });
    chrome.action.setBadgeBackgroundColor({ color: '#666666' });
    chrome.action.setTitle({ title: RESET_TOOLTIP });
    updateIconDots([]);

    chrome.storage.local.set({
        kickLootState: {
            status: 'reset',
            val: '',
            tooltip: RESET_TOOLTIP,
            challenges: [],
            nextResetAt: null,
            updatedAt: Date.now()
        }
    });
}

function checkResetState() {
    chrome.storage.local.get(['kickLootState'], (result) => {
        const state = result && result.kickLootState;
        if (!state) return;

        if (state.nextResetAt && Date.now() >= state.nextResetAt && state.status !== 'reset') {
            applyResetState();
            return;
        }

        if (Array.isArray(state.challenges) && state.challenges.length > 0) {
            updateIconDots(state.challenges);
        }
    });
}

function applyBadgeUpdate(message) {
    const challenges = Array.isArray(message.challenges) ? message.challenges : [];
    const nextResetAt = typeof message.nextResetAt === 'number' ? message.nextResetAt : null;
    const streak = typeof message.streak === 'number' ? message.streak : null;

    chrome.action.setBadgeText({ text: message.text || '' });
    chrome.action.setBadgeBackgroundColor({ color: message.color || '#555555' });

    if (message.tooltip) {
        chrome.action.setTitle({ title: message.tooltip });
    }

    updateIconDots(challenges);

    chrome.storage.local.set({
        kickLootState: {
            status: message.status,
            val: message.val,
            tooltip: message.tooltip,
            challenges: challenges,
            nextResetAt: nextResetAt,
            streak: streak,
            updatedAt: Date.now()
        }
    });

    if (nextResetAt && nextResetAt > Date.now()) {
        chrome.alarms.create(RESET_ALARM_NAME, { when: nextResetAt });
    } else {
        chrome.alarms.clear(RESET_ALARM_NAME);
    }
}

chrome.runtime.onMessage.addListener((message) => {
    if (!message || !message.type) return;

    if (message.type === 'UPDATE_BADGE') {
        if (message.status === 'loading') {
            chrome.storage.local.get(['kickLootState'], (result) => {
                const prev = result && result.kickLootState;
                const hasFreshData = prev && (
                    prev.status === 'reset' ||
                    (Array.isArray(prev.challenges) && prev.challenges.length > 0 && (!prev.nextResetAt || Date.now() < prev.nextResetAt))
                );
                if (hasFreshData) return;
                applyBadgeUpdate(message);
            });
            return;
        }
        applyBadgeUpdate(message);
    } else if (message.type === 'UPDATE_DROPS') {
        const campaigns = Array.isArray(message.drops) ? message.drops : [];
        chrome.storage.local.set({
            kickLootDrops: {
                campaigns: campaigns,
                updatedAt: Date.now()
            }
        });
    } else if (message.type === 'CHECK_RESET') {
        checkResetState();
    }
});

chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm && alarm.name === RESET_ALARM_NAME) {
        applyResetState();
    }
});

chrome.runtime.onStartup.addListener(checkResetState);
chrome.runtime.onInstalled.addListener(checkResetState);
