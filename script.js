(() => {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const isTouch  = window.matchMedia('(hover: none)').matches;

    // For the curious who open DevTools.
    console.log(
        '%c "Nothing is written." %c — T.E. Lawrence ',
        'background:#e8731a;color:#14110f;font:bold 14px "Courier New",monospace;padding:4px 10px;',
        'background:#14110f;color:#d6cdb5;font-style:italic;padding:4px 10px;'
    );

    /* ──────────────────────────────────────────────────────────
       EMBER FIELD
       ────────────────────────────────────────────────────────── */
    class EmberField {
        constructor(canvas) {
            this.canvas = canvas;
            this.ctx = canvas.getContext('2d');
            this.embers = [];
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
            this.canvas.width  = this.w * this.dpr;
            this.canvas.height = this.h * this.dpr;
            this.canvas.style.width  = this.w + 'px';
            this.canvas.style.height = this.h + 'px';
            this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
        }

        seed() {
            const density = isMobile ? 0.00012 : 0.00022;
            const count = Math.floor(this.w * this.h * density);
            this.embers = Array.from({ length: count }, () => this.makeEmber(true));
        }

        makeEmber(randomY = false) {
            return {
                x: Math.random() * this.w,
                y: randomY ? Math.random() * this.h : this.h + Math.random() * 40,
                vx: (Math.random() - 0.5) * 0.3,
                vy: -(0.15 + Math.random() * 0.45),
                r: Math.random() * 1.6 + 0.4,
                life: Math.random(),
                lifeSpeed: 0.002 + Math.random() * 0.005,
                hot: Math.random() > 0.85,
            };
        }

        tick(t) {
            if (t - this.lastFrame < this.frameInterval) {
                requestAnimationFrame((t2) => this.tick(t2));
                return;
            }
            this.lastFrame = t;

            const ctx = this.ctx;
            ctx.clearRect(0, 0, this.w, this.h);

            for (let i = 0; i < this.embers.length; i++) {
                const e = this.embers[i];
                e.x += e.vx;
                e.y += e.vy;
                e.life += e.lifeSpeed;
                e.vx += (Math.random() - 0.5) * 0.04;

                if (e.y < -10 || e.life > 1) {
                    this.embers[i] = this.makeEmber(false);
                    continue;
                }

                const flicker = 0.5 + 0.5 * Math.sin(e.life * 12);
                const alpha = (1 - e.life) * flicker;

                ctx.beginPath();
                if (e.hot) {
                    const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 4);
                    grad.addColorStop(0,   `rgba(255, 200, 120, ${alpha * 0.95})`);
                    grad.addColorStop(0.4, `rgba(232, 115, 26,  ${alpha * 0.7})`);
                    grad.addColorStop(1,   'rgba(232, 115, 26, 0)');
                    ctx.fillStyle = grad;
                    ctx.arc(e.x, e.y, e.r * 4, 0, Math.PI * 2);
                } else {
                    ctx.fillStyle = `rgba(232, 115, 26, ${alpha * 0.85})`;
                    ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
                }
                ctx.fill();
            }
            requestAnimationFrame((t2) => this.tick(t2));
        }

        start()    { requestAnimationFrame((t) => this.tick(t)); }
        snapshot() { this.tick(performance.now()); }
    }

    const emberCanvas = document.getElementById('embers');
    if (emberCanvas) {
        const field = new EmberField(emberCanvas);
        if (prefersReducedMotion) field.snapshot();
        else field.start();
    }

    /* ──────────────────────────────────────────────────────────
       CINEMATIC BARS
       Default state in CSS is "retracted" (off-screen). JS only closes
       them during the intro, then opens them again when intro dismisses.
       ────────────────────────────────────────────────────────── */
    const bars = document.querySelector('.cine-bars');
    function frameIntro()  { if (bars) bars.classList.add('is-intro-framing'); }
    function retractBars() { if (bars) bars.classList.remove('is-intro-framing'); }
    function snapBars() {
        if (!bars || prefersReducedMotion) return;
        bars.classList.add('is-snapping');
        setTimeout(() => bars.classList.remove('is-snapping'), 720);
    }

    /* ──────────────────────────────────────────────────────────
       INTRO — "THIS IS A WORK OF FICTION" → progress → flash
       ────────────────────────────────────────────────────────── */
    const intro = document.getElementById('intro');
    const INTRO_SEEN_KEY = 'bf1.introSeen';

    function runIntro() {
        const line1 = intro.querySelector('.intro__line--1');
        const line2 = intro.querySelector('.intro__line--2');
        const progress     = intro.querySelector('.intro__progress');
        const progressFill = intro.querySelector('.intro__progress-fill');
        const progressPct  = intro.querySelector('.intro__progress-pct');
        const skip         = intro.querySelector('.intro__skip');

        let cancelled = false;

        const typeTo = (el, text, speed = 35) => new Promise((resolve) => {
            el.style.opacity = 1;
            let i = 0;
            const step = () => {
                if (cancelled) return resolve();
                el.textContent = text.slice(0, i);
                i++;
                if (i > text.length) return resolve();
                setTimeout(step, speed);
            };
            step();
        });

        const waitFor = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

        const runProgress = () => new Promise((resolve) => {
            progress.classList.add('is-active');
            const start = performance.now();
            const dur = 1300;
            const tick = (t) => {
                if (cancelled) return resolve();
                const p = Math.min(1, (t - start) / dur);
                progressFill.style.width = (p * 100).toFixed(1) + '%';
                progressPct.textContent = String(Math.floor(p * 100)).padStart(2, '0') + '%';
                if (p >= 1) return resolve();
                requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
        });

        function cancel() { cancelled = true; dismissIntro(); }

        intro.addEventListener('click', cancel);
        if (skip) skip.addEventListener('click', (e) => { e.stopPropagation(); cancel(); });

        (async () => {
            await waitFor(250);
            await typeTo(line1, 'PRAKHAR BHANDARI', 55);
            await waitFor(400);
            await typeTo(line2, 'AI Systems Engineer — Portfolio', 30);
            await waitFor(400);
            await runProgress();
            await waitFor(200);
            if (!cancelled) dismissIntro();
        })();

        // Safety timeout — guarantees the intro never gets stuck on
        // unreliable mobile connections or broken promises.
        setTimeout(() => {
            if (intro && !intro.classList.contains('is-done')) cancel();
        }, 8000);
    }

    function dismissIntro() {
        if (!intro) return;
        intro.classList.add('is-done');
        retractBars();
        setTimeout(() => { intro.remove(); }, 900);
    }

    if (intro) {
        if (prefersReducedMotion || sessionStorage.getItem(INTRO_SEEN_KEY)) {
            intro.remove();
        } else {
            sessionStorage.setItem(INTRO_SEEN_KEY, '1');
            frameIntro();
            runIntro();
        }
    }

    /* ──────────────────────────────────────────────────────────
       ANTHOLOGY COVER + PICKER reveal
       ────────────────────────────────────────────────────────── */
    const coverReveals = [
        document.querySelector('.anthology__cover'),
        document.querySelector('.picker'),
    ].filter(Boolean);

    if (coverReveals.length) {
        const coverIO = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add('is-visible');
                    coverIO.unobserve(e.target);
                }
            });
        }, { threshold: 0.2 });
        coverReveals.forEach((el) => coverIO.observe(el));
    }

    /* ──────────────────────────────────────────────────────────
       TITLE CARDS — dramatic reveal + cine-bar snap
       ────────────────────────────────────────────────────────── */
    const titleCards = document.querySelectorAll('.title-card__frame');
    const titleIO = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                e.target.classList.add('is-visible');
                snapBars();
                titleIO.unobserve(e.target);
            }
        });
    }, { threshold: 0.3, rootMargin: '0px 0px -80px 0px' });
    titleCards.forEach((c) => titleIO.observe(c));

    /* ──────────────────────────────────────────────────────────
       MISSIONS + CODEX entries + STORY BODY + END CARD reveals
       ────────────────────────────────────────────────────────── */
    const revealTargets = [
        ...document.querySelectorAll('.mission'),
        ...document.querySelectorAll('.codex__entry'),
        ...document.querySelectorAll('.story-body > *'),
        ...document.querySelectorAll('.war-story__epilogue > *'),
        ...document.querySelectorAll('.comms > *'),
        ...document.querySelectorAll('.chapter-intro__lead'),
        ...document.querySelectorAll('.currently__body p'),
    ];

    const revealIO = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                e.target.classList.add('is-visible');
                revealIO.unobserve(e.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
    revealTargets.forEach((el) => revealIO.observe(el));

    const endcardBits = document.querySelectorAll('.endcard__line, .endcard__sub');
    if (endcardBits.length) {
        const endIO = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add('is-visible');
                    endIO.unobserve(e.target);
                }
            });
        }, { threshold: 0.6 });
        endcardBits.forEach((el) => endIO.observe(el));
    }

    /* ──────────────────────────────────────────────────────────
       TYPEWRITER — the prologue lead line
       ────────────────────────────────────────────────────────── */
    const typewriterTargets = document.querySelectorAll('[data-typewriter]');
    typewriterTargets.forEach((el) => {
        if (prefersReducedMotion) return;
        const full = el.textContent.trim();
        let hasRun = false;
        const tIO = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting && !hasRun) {
                    hasRun = true;
                    el.textContent = '';
                    let i = 0;
                    const step = () => {
                        if (i <= full.length) {
                            el.textContent = full.slice(0, i) + (i < full.length ? '▊' : '');
                            i++;
                            setTimeout(step, 20);
                        } else {
                            el.textContent = full;
                        }
                    };
                    step();
                    tIO.unobserve(e.target);
                }
            });
        }, { threshold: 0.5 });
        tIO.observe(el);
    });

    /* ──────────────────────────────────────────────────────────
       PARALLAX HERO TANK
       ────────────────────────────────────────────────────────── */
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg && !prefersReducedMotion && !isTouch) {
        let targetX = 0, targetY = 0, currentX = 0, currentY = 0;
        const MAX = 10;

        document.addEventListener('mousemove', (e) => {
            targetX = (e.clientX / window.innerWidth  - 0.5) * -MAX;
            targetY = (e.clientY / window.innerHeight - 0.5) * -MAX;
        });

        function lerp() {
            currentX += (targetX - currentX) * 0.05;
            currentY += (targetY - currentY) * 0.05;
            heroBg.style.transform = `translate(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px) scale(1.05)`;
            requestAnimationFrame(lerp);
        }
        lerp();
    }

    /* ──────────────────────────────────────────────────────────
       PICKER TILE CLICK — snap cine-bars on nav
       ────────────────────────────────────────────────────────── */
    document.querySelectorAll('.tile, .picker__begin').forEach((el) => {
        el.addEventListener('click', () => { snapBars(); });
    });

    /* ──────────────────────────────────────────────────────────
       RADIO TOGGLE — reveal only if audio exists
       ────────────────────────────────────────────────────────── */
    const radioBtn = document.getElementById('radio-toggle');
    const radioAudio = document.getElementById('radio-audio');

    if (radioBtn && radioAudio) {
        fetch(radioAudio.src, { method: 'HEAD' })
            .then((r) => { if (r.ok) radioBtn.hidden = false; })
            .catch(() => { /* no ambience — keep hidden */ });

        radioBtn.addEventListener('click', () => {
            const playing = radioBtn.getAttribute('aria-pressed') === 'true';
            if (playing) {
                radioAudio.pause();
                radioBtn.setAttribute('aria-pressed', 'false');
            } else {
                radioAudio.volume = 0.25;
                radioAudio.play().then(() => {
                    radioBtn.setAttribute('aria-pressed', 'true');
                }).catch(() => { radioBtn.hidden = true; });
            }
        });
    }

    /* ──────────────────────────────────────────────────────────
       EASTER EGGS
       ────────────────────────────────────────────────────────── */
    let keyBuf = '';
    window.addEventListener('keydown', (e) => {
        keyBuf = (keyBuf + e.key.toLowerCase()).slice(-12);

        // Rendezook — type it, tank barrel-rolls
        if (keyBuf.endsWith('rendezook') && heroBg) {
            heroBg.classList.remove('is-barrel-roll');
            void heroBg.offsetWidth;
            heroBg.classList.add('is-barrel-roll');
            setTimeout(() => heroBg.classList.remove('is-barrel-roll'), 1500);
        }

        // Replay intro
        if (keyBuf.endsWith('dossier') || keyBuf.endsWith('again')) {
            sessionStorage.removeItem(INTRO_SEEN_KEY);
            location.reload();
        }
    });

})();
