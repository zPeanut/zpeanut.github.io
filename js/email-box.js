(() => {
    const toggle = document.querySelector('[aria-controls="email-address"]');
    const box = document.getElementById('email-address');
    const copy = box.querySelector('.email-box');
    const label = copy.textContent.trim();
    const address = label.replace(' (at) ', '@').replace(' (dot) ', '.');

    let resetTimer;
    let hideTimer;

    function showBox() {
        clearTimeout(hideTimer);
        box.hidden = false;
        void copy.offsetWidth;
        copy.classList.add('visible');
        toggle.setAttribute('aria-expanded', 'true');
    }

    function hideBox() {
        if (!copy.classList.contains('visible')) return;

        copy.classList.remove('visible');
        toggle.setAttribute('aria-expanded', 'false');

        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
            box.hidden = true;
        }, 200);
    }

    toggle.addEventListener('click', () => {
        if (copy.classList.contains('visible')) {
            hideBox();
        } else {
            showBox();
        }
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
        }, 1000);
    });

    document.addEventListener('click', (event) => {
        if (!toggle.contains(event.target) &&
            !box.contains(event.target)) {
            hideBox();
        }
    });
})();