// ===== Idiomas =====
// O texto em inglês é o próprio HTML (idioma padrão para novos visitantes).
// As outras línguas ficam em scripts/i18n/<código>.js, com as mesmas chaves dos atributos:
//   data-i18n="chave"                 -> troca o conteúdo (aceita HTML)
//   data-i18n-attr="attr:chave;..."   -> troca atributos (placeholder, alt, aria-label, href...)
// Ordem de escolha: ?lang=xx na URL > escolha salva no navegador > inglês.
// Os seletores com bandeira (data-lang-menu no desktop, data-lang-flags no mobile) são montados aqui.
(function () {
    const html = document.documentElement;

    // código -> atributo lang do <html>, nome no próprio idioma e bandeira (classe do flag-icons)
    const LANGS = {
        en: { tag: 'en', name: 'English', flag: 'us' },
        pt: { tag: 'pt-BR', name: 'Português', flag: 'br' },
        es: { tag: 'es', name: 'Español', flag: 'es' },
        fr: { tag: 'fr', name: 'Français', flag: 'fr' },
        de: { tag: 'de', name: 'Deutsch', flag: 'de' },
        it: { tag: 'it', name: 'Italiano', flag: 'it' },
        tr: { tag: 'tr', name: 'Türkçe', flag: 'tr' }
    };
    const CODES = Object.keys(LANGS);
    const dicts = window.I18N || {};
    const flag = code => `<span class="fi fi-${LANGS[code].flag} lang-flag" aria-hidden="true"></span>`;

    // ----- monta os seletores -----
    document.querySelectorAll('[data-lang-menu]').forEach(menu => {
        menu.innerHTML = `
            <button type="button" class="lang-btn" aria-haspopup="listbox" aria-expanded="false"
                aria-label="Language" data-i18n-attr="aria-label:a11y.lang">
                <span data-lang-current></span>
                <i class="fa-solid fa-chevron-down lang-chevron" aria-hidden="true"></i>
            </button>
            <ul class="lang-list" role="listbox" hidden>
                ${CODES.map(code => `
                <li role="option" tabindex="-1" data-lang="${code}" lang="${LANGS[code].tag}">
                    ${flag(code)}<span>${LANGS[code].name}</span>
                </li>`).join('')}
            </ul>`;
    });

    document.querySelectorAll('[data-lang-flags]').forEach(row => {
        row.innerHTML = CODES.map(code => `
            <button type="button" class="lang-flag-btn" data-lang="${code}" lang="${LANGS[code].tag}"
                aria-label="${LANGS[code].name}" title="${LANGS[code].name}">${flag(code)}</button>`).join('');
    });

    // ----- traduções -----
    // textos usados só pelo JavaScript (não estão no HTML)
    const en = {
        'a11y.menuOpen': 'Open menu',
        'a11y.menuClose': 'Close menu',
        'form.sending': 'Sending...',
        'form.failed': "Couldn't send the message. Please try again later or reach me on WhatsApp/LinkedIn.",
        'form.network': 'Network error. Please try again.'
    };

    const textEls = document.querySelectorAll('[data-i18n]');
    const attrEls = document.querySelectorAll('[data-i18n-attr]');
    const parseAttrs = el => el.dataset.i18nAttr.split(';').map(pair => pair.split(':').map(s => s.trim()));

    // guarda o inglês original do HTML para poder voltar a ele
    textEls.forEach(el => {
        const key = el.dataset.i18n;
        if (!(key in en)) en[key] = el.innerHTML.trim();
    });
    attrEls.forEach(el => {
        parseAttrs(el).forEach(([attr, key]) => {
            if (!(key in en) && el.hasAttribute(attr)) en[key] = el.getAttribute(attr);
        });
    });

    let current = 'en';

    function t(key) {
        const dict = dicts[current] || {};
        return key in dict ? dict[key] : (key in en ? en[key] : key);
    }

    function setLanguage(lang, save) {
        if (!CODES.includes(lang)) lang = 'en';
        current = lang;

        textEls.forEach(el => { el.innerHTML = t(el.dataset.i18n); });
        attrEls.forEach(el => {
            parseAttrs(el).forEach(([attr, key]) => el.setAttribute(attr, t(key)));
        });

        html.lang = LANGS[lang].tag;

        // marca o idioma atual nos seletores
        document.querySelectorAll('[data-lang-current]').forEach(el => {
            el.innerHTML = flag(lang) + `<span>${LANGS[lang].name}</span>`;
        });
        document.querySelectorAll('.lang-list [data-lang]').forEach(li => {
            li.setAttribute('aria-selected', li.dataset.lang === lang);
        });
        document.querySelectorAll('.lang-flag-btn').forEach(btn => {
            btn.setAttribute('aria-pressed', btn.dataset.lang === lang);
        });

        if (save) {
            try { localStorage.lang = lang; } catch (e) { /* modo privado: só não salva */ }
        }
        document.dispatchEvent(new CustomEvent('languagechange', { detail: lang }));
    }

    window.i18n = { t, setLanguage, get lang() { return current; } };

    // ----- comportamento do menu (desktop) -----
    document.querySelectorAll('[data-lang-menu]').forEach(menu => {
        const btn = menu.querySelector('.lang-btn');
        const list = menu.querySelector('.lang-list');
        const items = Array.from(list.querySelectorAll('[data-lang]'));

        function open() {
            list.hidden = false;
            btn.setAttribute('aria-expanded', 'true');
            (items.find(li => li.dataset.lang === current) || items[0]).focus();
        }
        function close(focusBtn) {
            list.hidden = true;
            btn.setAttribute('aria-expanded', 'false');
            if (focusBtn) btn.focus();
        }
        function choose(li) {
            setLanguage(li.dataset.lang, true);
            close(true);
        }

        btn.addEventListener('click', () => (list.hidden ? open() : close(false)));
        btn.addEventListener('keydown', e => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); }
        });

        items.forEach(li => li.addEventListener('click', () => choose(li)));
        list.addEventListener('keydown', e => {
            const i = items.indexOf(document.activeElement);
            if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
            else if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
            else if (e.key === 'Home') { e.preventDefault(); items[0].focus(); }
            else if (e.key === 'End') { e.preventDefault(); items[items.length - 1].focus(); }
            else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i >= 0) choose(items[i]); }
            else if (e.key === 'Escape' || e.key === 'Tab') close(e.key === 'Escape');
        });

        // fecha ao clicar fora
        document.addEventListener('click', e => {
            if (!list.hidden && !menu.contains(e.target)) close(false);
        });
    });

    // ----- bandeiras lado a lado (mobile) -----
    document.querySelectorAll('.lang-flag-btn').forEach(btn => {
        btn.addEventListener('click', () => setLanguage(btn.dataset.lang, true));
    });

    // ----- idioma inicial -----
    try {
        const fromUrl = new URLSearchParams(location.search).get('lang');
        if (CODES.includes(fromUrl)) setLanguage(fromUrl, true);
        else setLanguage(CODES.includes(localStorage.lang) ? localStorage.lang : 'en', false);
    } finally {
        html.classList.remove('i18n-loading'); // mostra a página mesmo se algo falhar
    }
})();
