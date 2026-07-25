/* ==============================================
   CHEZ MAMA ROSE — JavaScript
   Interactions, animations, navigation
   ============================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ============================
    // 1. NAVIGATION
    // ============================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navOverlay = document.getElementById('navOverlay');
    const navLinks = document.querySelectorAll('.nav-link');
    const toTopBtn = document.getElementById('toTop');

    // Scroll — ajout classe "scrolled"
    const onScroll = () => {
        const y = window.scrollY;
        navbar.classList.toggle('scrolled', y > 30);
        toTopBtn.classList.toggle('visible', y > 600);
        updateActiveNav();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Hamburger
    const toggleMenu = (open) => {
        const isOpen = typeof open === 'boolean' ? open : !navMenu.classList.contains('open');
        hamburger.classList.toggle('open', isOpen);
        navMenu.classList.toggle('open', isOpen);
        navOverlay.classList.toggle('open', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    hamburger.addEventListener('click', () => toggleMenu());
    navOverlay.addEventListener('click', () => toggleMenu(false));
    navLinks.forEach(link => link.addEventListener('click', () => toggleMenu(false)));

    // Active nav
    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const scroll = window.scrollY + 150;
        sections.forEach(sec => {
            const top = sec.offsetTop;
            const h = sec.offsetHeight;
            const id = sec.getAttribute('id');
            if (scroll >= top && scroll < top + h) {
                navLinks.forEach(l => l.classList.remove('active'));
                const active = document.querySelector(`.nav-link[href="#${id}"]`);
                if (active) active.classList.add('active');
            }
        });
    }

    // Scroll to top
    toTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Smooth anchor scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const id = anchor.getAttribute('href');
            if (id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                const offset = target.offsetTop - 100;
                window.scrollTo({ top: offset, behavior: 'smooth' });
            }
        });
    });


    // ============================
    // 2. REVEAL ANIMATIONS
    // ============================
    const revealElements = document.querySelectorAll(
        '.plat-row, .value-item, .review-card, .contact-block, .section-intro, ' +
        '.extras-section, .story-img-col, .story-text-col, .story-stats'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    // Stagger dans les grilles
    document.querySelectorAll('.values-grid .value-item').forEach((el, i) => {
        el.classList.add(`reveal-delay-${i + 1}`);
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));


    // ============================
    // 3. PARALLAX LÉGER SUR HERO
    // ============================
    const heroBg = document.querySelector('.hero-bg img');
    if (heroBg && window.innerWidth > 768) {
        window.addEventListener('scroll', () => {
            const y = window.scrollY;
            if (y < window.innerHeight) {
                heroBg.style.transform = `scale(1.08) translateY(${y * 0.15}px)`;
            }
        }, { passive: true });
    }


    // ============================
    // 4. COMPTEUR ANIMÉ (stats)
    // ============================
    const statNums = document.querySelectorAll('.stat-num');
    let statsAnimated = false;

    const animateStats = () => {
        if (statsAnimated) return;
        statsAnimated = true;

        statNums.forEach(el => {
            const text = el.childNodes[0].textContent;
            const target = parseInt(text);
            if (isNaN(target)) return;
            
            const small = el.querySelector('small');
            const suffix = small ? small.textContent : '';
            const duration = 1800;
            const start = performance.now();

            const step = (now) => {
                const progress = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3); // ease out cubic
                const current = Math.floor(eased * target);
                el.childNodes[0].textContent = current;
                if (progress < 1) requestAnimationFrame(step);
                else el.childNodes[0].textContent = target;
            };
            requestAnimationFrame(step);
        });
    };

    const statsSection = document.querySelector('.story-stats');
    if (statsSection) {
        const statsObs = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) animateStats();
        }, { threshold: 0.5 });
        statsObs.observe(statsSection);
    }


    // ============================
    // 5. LOG
    // ============================
    console.log(
        '%c🍲 Chez Mama Rose %c— La vraie cuisine africaine',
        'color:#C8572A;font-size:18px;font-weight:bold;',
        'color:#8A8480;font-size:13px;'
    );
});
