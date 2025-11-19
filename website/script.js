// Improved mobile menu toggle with accessibility and outside/ESC close
const menu = document.querySelector('#menu');
const nav = document.querySelector('.links');

if (menu && nav) {
    // initialize ARIA
    menu.setAttribute('role', 'button');
    menu.setAttribute('aria-controls', 'main-navigation');
    menu.setAttribute('aria-expanded', 'false');

    // help identify the nav for ARIA (doesn't override existing id)
    if (!nav.id) nav.id = 'main-navigation';

    function openMenu() {
        menu.classList.add('open');
        nav.classList.add('active');
        menu.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
        menu.classList.remove('open');
        nav.classList.remove('active');
        menu.setAttribute('aria-expanded', 'false');
    }

    menu.addEventListener('click', (e) => {
        e.stopPropagation();
        if (nav.classList.contains('active')) closeMenu(); else openMenu();
    });

    // Close when clicking any link inside the menu
    nav.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => closeMenu());
    });

    // Close when clicking outside the menu
    document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !menu.contains(e.target) && nav.classList.contains('active')) {
            closeMenu();
        }
    });

    // Close on ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && nav.classList.contains('active')) closeMenu();
    });
}