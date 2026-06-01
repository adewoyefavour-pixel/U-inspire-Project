document.addEventListener('DOMContentLoaded', function () {
    const toggle = document.getElementById('mobile-toggle');
    const nav = document.getElementById('main-nav');
    let open = false;

    toggle.addEventListener('click', function () {
        open = !open;
        nav.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        // swap icon
        const img = toggle.querySelector('img');
        if (open) {
            img.src = 'images/icon-close.svg';
            toggle.setAttribute('aria-label', 'Close menu');
        } else {
            img.src = 'images/icon-hamburger.svg';
            toggle.setAttribute('aria-label', 'Open menu');
        }
    });

    // close on outside click
    document.addEventListener('click', function (e) {
        if (!nav.contains(e.target) && !toggle.contains(e.target) && open) {
            open = false;
            nav.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.querySelector('img').src = 'images/icon-hamburger.svg';
        }
    });
});
