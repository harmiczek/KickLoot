function formatMinutes(mins) {
    if (mins < 60) return `${mins} min left`;
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return m > 0 ? `${h}h ${m}m left` : `${h}h left`;
}

document.addEventListener('DOMContentLoaded', () => {
    chrome.storage.local.get(['kickLootState'], (result) => {
        const state = result.kickLootState;
        const content = document.getElementById('content');

        content.textContent = '';

        if (!state) {
            content.textContent = 'Open Kick.com and log in to initialize.';
            return;
        }

        if (state.status === 'error') {
            const errDiv = document.createElement('div');
            errDiv.style.color = '#FF4D4D';
            errDiv.textContent = 'Error communicating with Kick API.';
            content.appendChild(errDiv);
            return;
        }

        const list = Array.isArray(state.challenges) ? state.challenges : [];
        if (list.length === 0) {
            const defaultDiv = document.createElement('div');
            defaultDiv.textContent = state.tooltip || 'Checking status...';
            content.appendChild(defaultDiv);
            return;
        }

        for (const ch of list) {
            const card = document.createElement('div');
            card.className = 'card';

            const title = document.createElement('div');
            title.className = 'card-title';
            title.textContent = ch.name || 'Reward';
            card.appendChild(title);

            if (ch.status === 'claimed') {
                const statusDiv = document.createElement('div');
                statusDiv.className = 'card-claimed';
                statusDiv.textContent = '✔ Claimed';
                card.appendChild(statusDiv);

                if (ch.image) {
                    const imgContainer = document.createElement('div');
                    imgContainer.className = 'img-container';
                    const img = document.createElement('img');
                    img.src = ch.image;
                    img.alt = 'Reward Image';
                    imgContainer.appendChild(img);
                    card.appendChild(imgContainer);
                }
            } else if (ch.status === 'claimable') {
                const readyDiv = document.createElement('div');
                readyDiv.className = 'card-ready';
                readyDiv.textContent = 'Reward Ready! Claiming...';
                card.appendChild(readyDiv);
            } else {
                const progText = document.createElement('div');
                progText.className = 'card-progress-text';
                progText.textContent = `${formatMinutes(ch.remaining)} (${ch.progress}/${ch.threshold}m)`;
                card.appendChild(progText);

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
    });
});