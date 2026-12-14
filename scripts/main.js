document.addEventListener("DOMContentLoaded", function () {

    const html = document.documentElement;

    // ===== Menu mobile =====
    const mobileBtn = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    // abre (true) ou fecha (false) o menu mobile e anima o hambúrguer
    function setMobileMenu(open) {
        if (!mobileBtn || !mobileMenu) return;
        const spans = mobileBtn.querySelectorAll('span');

        mobileMenu.classList.toggle('hidden', !open);
        mobileBtn.classList.toggle('open', open);
        mobileBtn.setAttribute('aria-expanded', open);
        mobileBtn.setAttribute('aria-label', window.i18n.t(open ? 'a11y.menuClose' : 'a11y.menuOpen'));

        spans[0].style.transform = open ? 'rotate(45deg) translateY(11px)' : '';
        spans[1].style.opacity = open ? '0' : '1';
        spans[2].style.transform = open ? 'rotate(-45deg) translateY(-11px)' : '';
    }

    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => {
            setMobileMenu(!mobileBtn.classList.contains('open'));
        });
    }

    // ao trocar de idioma, atualiza o rótulo do botão e fecha o menu
    document.addEventListener('languagechange', () => setMobileMenu(false));
    setMobileMenu(false);

    // fecha o menu mobile ao escolher uma seção (a rolagem suave é feita pelo CSS)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', () => setMobileMenu(false));
    });


    // ===== Tema claro/escuro (a preferência inicial é aplicada no <head>) =====
    const themeSwitch = document.getElementById('theme-switch');
    const themeIcon = document.getElementById('theme-icon');
    const themeSwitchMobile = document.getElementById('theme-switch-mobile');
    const themeIconMobile = document.getElementById('theme-icon-mobile');

    function updateSwitch() {
        const isDark = html.classList.contains('dark');

        if (themeSwitch) {
            themeSwitch.style.left = isDark ? '32px' : '4px';
            themeIcon.textContent = isDark ? '🌙' : '☀️';
        }
        if (themeSwitchMobile) {
            themeSwitchMobile.style.left = isDark ? '28px' : '4px';
            themeIconMobile.textContent = isDark ? '🌙' : '☀️';
        }
    }

    function toggleTheme() {
        html.classList.toggle('dark');
        localStorage.theme = html.classList.contains('dark') ? 'dark' : 'light';
        updateSwitch();
    }

    updateSwitch();
    ['toggle-theme', 'toggle-theme-mobile'].forEach(id => {
        const btn = document.getElementById(id);
        if (btn) btn.addEventListener('click', toggleTheme);
    });


    // ===== Navbar: sombra ao rolar =====
    const navbar = document.getElementById('navbar');
    function onScroll() {
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 10);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();


    // ===== Destaca no menu a seção visível =====
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = Array.from(navLinks)
        .map(link => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id);
                });
            });
        }, { rootMargin: '-45% 0px -50% 0px' });

        sections.forEach(section => sectionObserver.observe(section));
    }


    // ===== Animação de entrada ao rolar =====
    const revealEls = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealEls.forEach(el => revealObserver.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('is-visible'));
    }


    // ===== Ano atual no rodapé =====
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

});
