(() => {
    const toggle = document.querySelector('[aria-controls="email-address"]');
    const box = document.getElementById('email-address');
    const copy = box.querySelector('.email-box');
    const label = copy.textContent.trim();
    const address = label.replace(' (at) ', '@').replace(' (dot) ', '.');
    let resetTimer;

    toggle.addEventListener('click', () => {
        box.hidden = !box.hidden;
        toggle.setAttribute('aria-expanded', String(!box.hidden));
    });

    copy.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(address);
        } catch {
            window.prompt('copy email address', address);
            return;
        }
        clearTimeout(resetTimer);
        copy.textContent = 'copied!';
        resetTimer = setTimeout(() => {
            copy.textContent = label;
        }, 800);
    });
})();