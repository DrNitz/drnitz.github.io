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

    // Smooth 3D perspective tilt & depth interaction for background anatomical figure
    const anatomyFig = document.getElementById('anatomy-figure');
    if (anatomyFig && !reduceMotion) {
        const finePointer = window.matchMedia('(pointer: fine)').matches;
        let rafId = null;
        let targetX = 0, targetY = 0, targetZ = 0, targetRx = 0, targetRy = 0;
        let curX = 0, curY = 0, curZ = 0, curRx = 0, curRy = 0;
        let pointerNx = 0, pointerNy = 0;

        function computeTargets() {
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            const scrollProg = Math.min(1, Math.max(0, window.scrollY / maxScroll));
            const scrollRx = (scrollProg - 0.5) * -6;
            const scrollYOffset = (scrollProg - 0.5) * -22;

            if (finePointer) {
                const dist = Math.min(1, Math.hypot(pointerNx, pointerNy));
                targetX = pointerNx * 22;
                targetY = pointerNy * 16 + scrollYOffset;
                targetZ = (1 - dist) * 24;
                targetRy = pointerNx * 14;
                targetRx = -pointerNy * 9 + scrollRx;
            } else {
                targetX = 0;
                targetY = scrollYOffset;
                targetZ = Math.sin(scrollProg * Math.PI) * 16;
                targetRy = (scrollProg - 0.5) * 8;
                targetRx = scrollRx;
            }
        }

        function tick() {
            const ease = 0.075;
            curX += (targetX - curX) * ease;
            curY += (targetY - curY) * ease;
            curZ += (targetZ - curZ) * ease;
            curRx += (targetRx - curRx) * ease;
            curRy += (targetRy - curRy) * ease;

            anatomyFig.style.transform =
                `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, ${curZ.toFixed(2)}px) ` +
                `rotateX(${curRx.toFixed(2)}deg) rotateY(${curRy.toFixed(2)}deg)`;

            const settled =
                Math.abs(targetX - curX) < 0.05 &&
                Math.abs(targetY - curY) < 0.05 &&
                Math.abs(targetZ - curZ) < 0.05 &&
                Math.abs(targetRx - curRx) < 0.02 &&
                Math.abs(targetRy - curRy) < 0.02;

            if (settled) {
                rafId = null;
            } else {
                rafId = requestAnimationFrame(tick);
            }
        }

        function startLoop() {
            computeTargets();
            if (!rafId) rafId = requestAnimationFrame(tick);
        }

        if (finePointer) {
            window.addEventListener(
                'pointermove',
                (e) => {
                    pointerNx = (e.clientX / window.innerWidth - 0.5) * 2;
                    pointerNy = (e.clientY / window.innerHeight - 0.5) * 2;
                    startLoop();
                },
                { passive: true }
            );
            document.addEventListener('pointerleave', () => {
                pointerNx = 0;
                pointerNy = 0;
                startLoop();
            });
            window.addEventListener('blur', () => {
                pointerNx = 0;
                pointerNy = 0;
                startLoop();
            });
        }

        window.addEventListener('scroll', startLoop, { passive: true });
        window.addEventListener('resize', startLoop, { passive: true });
        startLoop();
    }
})();
