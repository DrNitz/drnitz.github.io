/* Dr.Nitz — Shared Lightweight Site Interactions (Zero Dependencies) */
(function () {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const systemLight = window.matchMedia('(prefers-color-scheme: light)');
    const themeToggle = document.getElementById('theme-toggle');
    const themeMeta = document.getElementById('theme-color');

    function applyTheme(theme, persist) {
        const next = theme === 'light' ? 'light' : 'dark';
        root.dataset.theme = next;
        if (themeMeta) {
            themeMeta.content = next === 'light' ? '#f6f5f0' : '#0c1215';
        }
        if (themeToggle) {
            themeToggle.setAttribute(
                'aria-label',
                next === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
            );
            themeToggle.setAttribute('aria-pressed', next === 'light' ? 'true' : 'false');
        }
        if (persist) {
            try { localStorage.setItem('theme', next); } catch (e) {}
        }
    }

    applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark', false);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light', true);
        });
    }

    systemLight.addEventListener('change', (e) => {
        let stored = null;
        try { stored = localStorage.getItem('theme'); } catch (err) {}
        if (!stored) applyTheme(e.matches ? 'light' : 'dark', false);
    });

    // Image fallbacks
    function handleImgError(img) {
        if (img.dataset.fallback) {
            img.src = img.dataset.fallback;
        } else {
            img.classList.add('is-hidden');
        }
    }

    document.querySelectorAll('img[data-fallback]').forEach((img) => {
        if (img.complete && img.naturalWidth === 0) handleImgError(img);
        else img.addEventListener('error', () => handleImgError(img), { once: true });
    });

    // Reveal sections gently on scroll
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length) {
        if (!reduceMotion && 'IntersectionObserver' in window) {
            const io = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('is-visible');
                            io.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.1, rootMargin: '0px 0px -5% 0px' }
            );
            reveals.forEach((el) => io.observe(el));
        } else {
            reveals.forEach((el) => el.classList.add('is-visible'));
        }
    }

    // Optional section scrollspy for anchor-nav pages
    const spyLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
    const spyTargets = spyLinks
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    if (spyLinks.length && spyTargets.length) {
        let spyTicking = false;
        let clickLock = null;

        function setActive(activeLink) {
            spyLinks.forEach((link) => {
                const active = link === activeLink;
                link.classList.toggle('is-active', active);
                if (active) link.setAttribute('aria-current', 'true');
                else link.removeAttribute('aria-current');
            });
        }

        function updateSpy() {
            spyTicking = false;
            if (clickLock) return;
            if (window.scrollY < 48) {
                setActive(null);
                return;
            }
            const topEdge = 80;
            const bottomEdge = window.innerHeight;
            let best = null;
            let bestVisible = 0;

            spyTargets.forEach((section) => {
                const rect = section.getBoundingClientRect();
                const visible = Math.min(rect.bottom, bottomEdge) - Math.max(rect.top, topEdge);
                if (visible > bestVisible) {
                    bestVisible = visible;
                    best = section;
                }
            });

            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
                const last = spyTargets[spyTargets.length - 1];
                if (last) best = last;
            }

            const activeLink = best
                ? spyLinks.find((link) => link.getAttribute('href') === '#' + best.id)
                : null;
            setActive(activeLink);
        }

        function requestSpy() {
            if (!spyTicking) {
                spyTicking = true;
                requestAnimationFrame(updateSpy);
            }
        }

        spyLinks.forEach((link) => {
            link.addEventListener('click', () => {
                clickLock = link;
                setActive(link);
            });
        });

        ['wheel', 'touchmove', 'keydown'].forEach((evt) => {
            window.addEventListener(evt, () => { clickLock = null; }, { passive: true });
        });

        window.addEventListener('pointerdown', (e) => {
            if (!e.target.closest || !e.target.closest('.site-nav')) clickLock = null;
        });

        window.addEventListener('scroll', requestSpy, { passive: true });
        window.addEventListener('resize', requestSpy);
        updateSpy();
    }

    // Subtle parallax for framed anatomical plate (fine pointers only)
    const plate = document.querySelector('[data-parallax-plate]');
    if (plate && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
        let raf = null;
        let tx = 0;
        let ty = 0;
        window.addEventListener(
            'pointermove',
            (e) => {
                tx = (e.clientX / window.innerWidth - 0.5) * 14;
                ty = (e.clientY / window.innerHeight - 0.5) * 14;
                if (!raf) {
                    raf = requestAnimationFrame(() => {
                        plate.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
                        raf = null;
                    });
                }
            },
            { passive: true }
        );
    }
})();
