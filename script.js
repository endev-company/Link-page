document.addEventListener("DOMContentLoaded", () => {

    const CONFIG = {
        email: "companyendev@gmail.com",
        currentLang: 'pt'
    };

    const TRANSLATIONS = {
        pt: {
            subtitle: "Desenvolvimento Web",
            budget: "Solicitar um orçamento",
            portfolio: "Conheça nosso portfólio",
            github: "GitHub",
            email: "Email",
            instagram: "Instagram",
            whatsapp: "WhatsApp",
            toastEmail: "E-mail copiado para a área de transferência!",
            toastLink: "Abrindo aplicativo...",
            langBtn: "EN"
        },
        en: {
            subtitle: "Web Development",
            budget: "Request a quote",
            portfolio: "Check out our portfolio",
            github: "GitHub",
            email: "Email",
            instagram: "Instagram",
            whatsapp: "WhatsApp",
            toastEmail: "Email copied to clipboard!",
            toastLink: "Opening application...",
            langBtn: "PT"
        }
    };

    const toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    document.body.appendChild(toastContainer);

    function showToast(messageKey) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = TRANSLATIONS[CONFIG.currentLang][messageKey];
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    const cards = document.querySelectorAll('.link-card');

    function initCardEffects() {
        cards.forEach(card => {

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                card.style.setProperty('--x', `${x}px`);
                card.style.setProperty('--y', `${y}px`);

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -10;
                const rotateY = ((x - centerX) / centerX) * 10;

                card.style.transform =
                    `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform =
                    `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
            });

            card.addEventListener('click', function (e) {
                const href = this.getAttribute('href');

                const rect = card.getBoundingClientRect();
                const circle = document.createElement('span');
                const diameter = Math.max(rect.width, rect.height);
                const radius = diameter / 2;

                circle.style.width = circle.style.height = `${diameter}px`;
                circle.style.left = `${e.clientX - rect.left - radius}px`;
                circle.style.top = `${e.clientY - rect.top - radius}px`;
                circle.classList.add('ripple');

                const existingRipple = card.querySelector('.ripple');
                if (existingRipple) existingRipple.remove();
                card.appendChild(circle);

                card.classList.add('active');
                setTimeout(() => card.classList.remove('active'), 200);

                if (href.startsWith('mailto:')) {
                    e.preventDefault();
                    navigator.clipboard.writeText(CONFIG.email).then(() => {
                        showToast('toastEmail');
                    });

                } else if (href !== '#') {
                    showToast('toastLink');

                } else if (href.startsWith('#') && href.length > 1) {
                    e.preventDefault();
                    document.querySelector(href)
                        .scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    const langBtn = document.getElementById('lang-toggle');
    const translatableElements = document.querySelectorAll('[data-i18n]');

    function toggleLanguage() {
        CONFIG.currentLang = CONFIG.currentLang === 'pt' ? 'en' : 'pt';

        translatableElements.forEach(el => {
            const key = el.getAttribute('data-i18n');

            if (TRANSLATIONS[CONFIG.currentLang][key]) {
                el.style.opacity = '0';

                setTimeout(() => {
                    el.textContent = TRANSLATIONS[CONFIG.currentLang][key];
                    el.style.opacity = '1';
                }, 200);
            }
        });

        langBtn.textContent = TRANSLATIONS[CONFIG.currentLang].langBtn;
    }

    function init() {
        initCardEffects();
        if (langBtn) langBtn.addEventListener('click', toggleLanguage);
    }

    init();
});