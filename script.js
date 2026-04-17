(() => {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    // For the curious who open DevTools.
    console.log(
        '%c Bang. %c See you, space cowboy... ',
        'background:#f4c430;color:#0a0e17;font:bold 14px monospace;padding:4px 8px;',
        'background:#0a0e17;color:#e8dcc4;font-style:italic;padding:4px 8px;'
    );

    /* ──────────────────────────────────────────────────────────
       STARFIELD — parallax canvas
       ────────────────────────────────────────────────────────── */
    class Starfield {
        constructor(canvas) {
            this.canvas = canvas;
            this.ctx = canvas.getContext('2d');
            this.stars = [];
            this.dpr = Math.min(window.devicePixelRatio || 1, 2);
            this.lastFrame = 0;
            this.frameInterval = isMobile ? 1000 / 30 : 1000 / 60;
            this.resize();
            this.seed();
            window.addEventListener('resize', () => { this.resize(); this.seed(); });
        }

        resize() {
            this.w = window.innerWidth;
            this.h = window.innerHeight;
            this.canvas.width = this.w * this.dpr;
            this.canvas.height = this.h * this.dpr;
            this.canvas.style.width = this.w + 'px';
            this.canvas.style.height = this.h + 'px';
            this.ctx.scale(this.dpr, this.dpr);
        }

        seed() {
            const density = isMobile ? 0.00018 : 0.00030;
            const count = Math.floor(this.w * this.h * density);
            this.stars = Array.from({ length: count }, () => ({
                x: Math.random() * this.w,
                y: Math.random() * this.h,
                z: Math.random() * 3 + 0.5,            // parallax depth
                r: Math.random() * 1.3 + 0.2,
                tw: Math.random() * Math.PI * 2,        // twinkle phase
                twSpeed: 0.005 + Math.random() * 0.015,
            }));
        }

        tick(t) {
            if (t - this.lastFrame < this.frameInterval) {
                requestAnimationFrame((t2) => this.tick(t2));
                return;
            }
            this.lastFrame = t;

            const ctx = this.ctx;
            ctx.clearRect(0, 0, this.w, this.h);

            for (const s of this.stars) {
                s.y += s.z * 0.08;
                s.tw += s.twSpeed;
                if (s.y > this.h) { s.y = 0; s.x = Math.random() * this.w; }

                const twinkle = 0.55 + 0.45 * Math.sin(s.tw);
                const alpha = Math.min(1, (s.z / 3) * twinkle);

                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fillStyle = s.z > 2.2
                    ? `rgba(244, 196, 48, ${alpha * 0.9})`
                    : `rgba(232, 220, 196, ${alpha * 0.7})`;
                ctx.fill();
            }
            requestAnimationFrame((t2) => this.tick(t2));
        }

        start() { requestAnimationFrame((t) => this.tick(t)); }

        snapshot() {
            // One-frame render for reduced-motion users
            this.tick(performance.now());
        }
    }

    const canvas = document.getElementById('starfield');
    if (canvas) {
        const field = new Starfield(canvas);
        if (prefersReducedMotion) field.snapshot();
        else field.start();
    }

    /* ──────────────────────────────────────────────────────────
       INTRO — "3, 2, 1, LET'S JAM"
       ────────────────────────────────────────────────────────── */
    const intro = document.getElementById('intro');
    const INTRO_SEEN_KEY = 'bebop.introSeen';

    function dismissIntro() {
        if (!intro) return;
        intro.classList.add('is-done');
        setTimeout(() => { intro.remove(); }, 800);
    }

    if (intro) {
        if (prefersReducedMotion || sessionStorage.getItem(INTRO_SEEN_KEY)) {
            intro.remove();
        } else {
            sessionStorage.setItem(INTRO_SEEN_KEY, '1');
            setTimeout(dismissIntro, 3400);
            intro.addEventListener('click', dismissIntro);
            const skip = intro.querySelector('.intro__skip');
            if (skip) skip.addEventListener('click', (e) => { e.stopPropagation(); dismissIntro(); });
        }
    }

    /* ──────────────────────────────────────────────────────────
       INTERSECTION REVEALS
       ────────────────────────────────────────────────────────── */
    const cards = document.querySelectorAll('.session__card');
    cards.forEach((c) => c.classList.add('reveal-card'));

    const revealTargets = [
        ...document.querySelectorAll('.session__card'),
        ...document.querySelectorAll('.about > *'),
        ...document.querySelectorAll('.bounty'),
        ...document.querySelectorAll('.project'),
        ...document.querySelectorAll('.arsenal__row'),
        ...document.querySelectorAll('.contact > *'),
    ];

    revealTargets.forEach((el) => {
        if (!el.classList.contains('session__card')) el.classList.add('reveal');
    });

    const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                e.target.classList.add('is-visible');
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -80px 0px' });

    revealTargets.forEach((el) => io.observe(el));

    /* ──────────────────────────────────────────────────────────
       OUTRO — "See you space cowboy..." fade
       ────────────────────────────────────────────────────────── */
    const outro = document.querySelector('.outro__text');
    if (outro) {
        const outroIO = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add('is-visible');
                    outroIO.unobserve(e.target);
                }
            });
        }, { threshold: 0.6 });
        outroIO.observe(outro);
    }

    /* ──────────────────────────────────────────────────────────
       TYPEWRITER — the About lead paragraph
       ────────────────────────────────────────────────────────── */
    const typewriterTargets = document.querySelectorAll('[data-typewriter]');
    typewriterTargets.forEach((el) => {
        const full = el.textContent.trim();
        if (prefersReducedMotion) return;

        let hasRun = false;
        const typeIO = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting && !hasRun) {
                    hasRun = true;
                    el.textContent = '';
                    let i = 0;
                    const type = () => {
                        if (i <= full.length) {
                            el.textContent = full.slice(0, i) + (i < full.length ? '▊' : '');
                            i++;
                            setTimeout(type, 22);
                        } else {
                            el.textContent = full;
                        }
                    };
                    type();
                    typeIO.unobserve(e.target);
                }
            });
        }, { threshold: 0.5 });
        typeIO.observe(el);
    });

    /* ──────────────────────────────────────────────────────────
       JAZZ TOGGLE — only shown if the audio file actually loads
       ────────────────────────────────────────────────────────── */
    const jazzBtn = document.getElementById('jazz-toggle');
    const jazzAudio = document.getElementById('jazz-audio');

    if (jazzBtn && jazzAudio) {
        // Probe the audio file — if it 404s, leave the toggle hidden.
        fetch(jazzAudio.src, { method: 'HEAD' })
            .then((r) => { if (r.ok) jazzBtn.hidden = false; })
            .catch(() => { /* audio missing — keep hidden */ });

        jazzBtn.addEventListener('click', () => {
            const playing = jazzBtn.getAttribute('aria-pressed') === 'true';
            if (playing) {
                jazzAudio.pause();
                jazzBtn.setAttribute('aria-pressed', 'false');
            } else {
                jazzAudio.volume = 0.35;
                jazzAudio.play().then(() => {
                    jazzBtn.setAttribute('aria-pressed', 'true');
                }).catch(() => {
                    jazzBtn.hidden = true;
                });
            }
        });
    }

    /* ──────────────────────────────────────────────────────────
       SECRET KEYSTROKE — type the right word to replay the intro
       ────────────────────────────────────────────────────────── */
    let buf = '';
    window.addEventListener('keydown', (e) => {
        buf = (buf + e.key.toLowerCase()).slice(-5);
        if (buf.endsWith('jazz') || buf.endsWith('bebop') || buf.endsWith('bang')) {
            sessionStorage.removeItem(INTRO_SEEN_KEY);
            location.reload();
        }
    });

})();
