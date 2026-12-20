function initHeroCanvas() {
    const container = document.getElementById('hero-canvas-container');
    const stage = document.getElementById('hero-canvas-3d');
    const sheen = document.getElementById('hero-canvas-sheen');
    if (!container || !stage) return;

    const layers = Array.from(stage.querySelectorAll('[data-depth]')).map((el) => ({
        el,
        baseZ: parseFloat(el.getAttribute('data-base-z') || '0'),
        depth: parseFloat(el.getAttribute('data-depth') || '0'),
    }));

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- Interactive Tabs & Live Preview Controls ---
    const tabButtons = Array.from(stage.querySelectorAll('[data-hero-tab]'));
    const tabPanels = Array.from(stage.querySelectorAll('[data-hero-panel]'));
    const modeLabel = document.getElementById('hero-active-mode');
    const accentGlow = document.getElementById('hero-preview-glow');
    const previewCta = document.getElementById('hero-preview-cta');
    const previewPill = document.getElementById('hero-preview-pill');
    const swatchButtons = Array.from(stage.querySelectorAll('[data-hero-swatch]'));
    const presetButtons = Array.from(stage.querySelectorAll('[data-hero-preset]'));
    const buildToggles = Array.from(stage.querySelectorAll('[data-hero-toggle]'));
    const curveBase = document.getElementById('hero-motion-base');
    const curveGlow = document.getElementById('hero-motion-glow');
    const motionOrb = document.getElementById('hero-motion-orb');

    const tabNames = ['design', 'motion', 'build'];
    const modeLabels = {
        design: 'Surface System',
        motion: 'Spring Physics',
        build: 'Edge Delivery',
    };

    let activeTabIndex = 0;
    let userInteracted = false;

    function setActiveTab(tabName, triggerPulse = true) {
        activeTabIndex = Math.max(0, tabNames.indexOf(tabName));

        for (const btn of tabButtons) {
            const isActive = btn.getAttribute('data-hero-tab') === tabName;
            btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
            btn.classList.toggle('bg-white/[0.12]', isActive);
            btn.classList.toggle('text-white', isActive);
            btn.classList.toggle('border-white/[0.16]', isActive);
            btn.classList.toggle('text-slate-400', !isActive);
            btn.classList.toggle('border-transparent', !isActive);
        }

        for (const panel of tabPanels) {
            const isActive = panel.getAttribute('data-hero-panel') === tabName;
            panel.classList.toggle('hidden', !isActive);
            if (isActive) {
                panel.classList.remove('hero-panel-enter');
                void panel.offsetWidth;
                panel.classList.add('hero-panel-enter');
            }
        }

        if (modeLabel) {
            modeLabel.textContent = modeLabels[tabName] || 'Interactive Layer';
        }

        if (triggerPulse) {
            clickPulseTime = elapsed;
        }
    }

    for (const btn of tabButtons) {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            userInteracted = true;
            setActiveTab(btn.getAttribute('data-hero-tab'), true);
        });
    }

    // Swatch switcher inside Design tab
    const swatchStyles = {
        indigo: {
            glow: 'rgba(99, 102, 241, 0.28)',
            ctaBg: '#6366f1',
            pillBorder: 'rgba(129, 140, 248, 0.35)',
            pillText: '#a5b4fc',
        },
        cyan: {
            glow: 'rgba(6, 182, 212, 0.28)',
            ctaBg: '#06b6d4',
            pillBorder: 'rgba(34, 211, 238, 0.35)',
            pillText: '#67e8f9',
        },
        amber: {
            glow: 'rgba(245, 158, 11, 0.24)',
            ctaBg: '#f59e0b',
            pillBorder: 'rgba(251, 191, 36, 0.35)',
            pillText: '#fcd34d',
        },
    };

    for (const sw of swatchButtons) {
        sw.addEventListener('click', (e) => {
            e.stopPropagation();
            userInteracted = true;
            const key = sw.getAttribute('data-hero-swatch');
            const cfg = swatchStyles[key];
            if (!cfg) return;

            for (const item of swatchButtons) {
                const active = item === sw;
                item.classList.toggle('ring-2', active);
                item.classList.toggle('ring-white/80', active);
                item.classList.toggle('scale-110', active);
            }
            if (accentGlow) {
                accentGlow.style.background = `radial-gradient(circle at 30% 20%, ${cfg.glow}, transparent 70%)`;
            }
            if (previewCta) {
                previewCta.style.backgroundColor = cfg.ctaBg;
            }
            if (previewPill) {
                previewPill.style.borderColor = cfg.pillBorder;
                previewPill.style.color = cfg.pillText;
            }
        });
    }

    // Motion curve preset switcher inside Motion tab
    const curvePaths = {
        snappy: {
            d: 'M 8 88 C 34 86, 48 16, 102 36 C 142 50, 156 18, 192 20',
            orbCx: 146,
            orbCy: 36,
        },
        smooth: {
            d: 'M 8 88 C 56 88, 68 24, 104 52 C 138 78, 152 20, 192 22',
            orbCx: 104,
            orbCy: 52,
        },
        elastic: {
            d: 'M 8 88 C 46 88, 56 10, 96 64 C 128 96, 156 12, 192 24',
            orbCx: 162,
            orbCy: 24,
        },
    };

    for (const preset of presetButtons) {
        preset.addEventListener('click', (e) => {
            e.stopPropagation();
            userInteracted = true;
            const key = preset.getAttribute('data-hero-preset');
            const cfg = curvePaths[key];
            if (!cfg) return;

            for (const btn of presetButtons) {
                const active = btn === preset;
                btn.classList.toggle('bg-indigo-500/25', active);
                btn.classList.toggle('border-indigo-400/50', active);
                btn.classList.toggle('text-white', active);
                btn.classList.toggle('bg-white/[0.03]', !active);
                btn.classList.toggle('border-white/[0.08]', !active);
                btn.classList.toggle('text-slate-400', !active);
            }

            if (curveBase) curveBase.setAttribute('d', cfg.d);
            if (curveGlow) curveGlow.setAttribute('d', cfg.d);
            if (motionOrb) {
                motionOrb.setAttribute('cx', String(cfg.orbCx));
                motionOrb.setAttribute('cy', String(cfg.orbCy));
            }
        });
    }

    // Build feature toggles inside Build tab
    for (const toggle of buildToggles) {
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            userInteracted = true;
            const current = toggle.getAttribute('data-enabled') === 'true';
            const next = !current;
            toggle.setAttribute('data-enabled', next ? 'true' : 'false');

            const dot = toggle.querySelector('[data-toggle-dot]');
            toggle.classList.toggle('border-indigo-400/40', next);
            toggle.classList.toggle('bg-indigo-500/10', next);
            toggle.classList.toggle('border-white/[0.07]', !next);
            toggle.classList.toggle('bg-black/40', !next);

            if (dot) {
                dot.classList.toggle('bg-cyan-400', next);
                dot.classList.toggle('bg-slate-600', !next);
            }
        });
    }

    // Gentle auto-cycle between tabs when user hasn't interacted or hovered
    let autoSwitchAccum = 0;

    // --- 3D Perspective & Depth Parallax Physics ---
    const baseRotX = 10.0;
    const baseRotY = -14.0;
    const baseRotZ = -1.1;

    const pointer = { nx: 0, ny: 0, hovered: false };
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragOffsetX = 0;
    let dragOffsetY = 0;

    let curRotX = baseRotX;
    let curRotY = baseRotY;
    let curRotZ = baseRotZ;
    let curFloatY = 0;
    let curParallaxX = 0;
    let curParallaxY = 0;
    let curExplode = 1;
    let hoverBoost = 0;
    let clickPulseTime = -10;

    container.addEventListener('pointerenter', () => {
        pointer.hovered = true;
    });

    container.addEventListener('pointerleave', () => {
        pointer.hovered = false;
        isDragging = false;
        container.classList.remove('cursor-grabbing');
    });

    container.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button, [data-hero-control]')) {
            return;
        }
        isDragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
        clickPulseTime = elapsed;
        container.classList.add('cursor-grabbing');
    });

    window.addEventListener('pointerup', () => {
        if (!isDragging) return;
        isDragging = false;
        container.classList.remove('cursor-grabbing');
    });

    window.addEventListener('pointermove', (e) => {
        const rect = container.getBoundingClientRect();
        if (
            rect.width > 0 &&
            rect.height > 0 &&
            e.clientX >= rect.left - 100 &&
            e.clientX <= rect.right + 100 &&
            e.clientY >= rect.top - 100 &&
            e.clientY <= rect.bottom + 100
        ) {
            const insideX = (e.clientX - rect.left) / rect.width;
            const insideY = (e.clientY - rect.top) / rect.height;
            pointer.nx = Math.max(-1.2, Math.min(1.2, insideX * 2 - 1));
            pointer.ny = Math.max(-1.2, Math.min(1.2, -(insideY * 2 - 1)));
        } else {
            pointer.nx = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1)) * 0.55;
            pointer.ny = Math.max(-1, Math.min(1, -((e.clientY / window.innerHeight) * 2 - 1))) * 0.55;
        }

        if (isDragging) {
            const dx = e.clientX - prevX;
            const dy = e.clientY - prevY;
            prevX = e.clientX;
            prevY = e.clientY;
            dragOffsetY = Math.max(-24, Math.min(24, dragOffsetY + dx * 0.16));
            dragOffsetX = Math.max(-18, Math.min(18, dragOffsetX - dy * 0.16));
        }
    }, { passive: true });

    let isVisible = true;
    new IntersectionObserver(
        (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
    ).observe(container);

    let lastTime = performance.now();
    let elapsed = 0;

    function lerp(a, b, t) {
        return a + (b - a) * t;
    }

    function animate(now = performance.now()) {
        requestAnimationFrame(animate);
        if (!isVisible) {
            lastTime = now;
            return;
        }

        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        elapsed += dt;

        if (!userInteracted && !pointer.hovered && !prefersReducedMotion) {
            autoSwitchAccum += dt;
            if (autoSwitchAccum >= 5.5) {
                autoSwitchAccum = 0;
                const nextIndex = (activeTabIndex + 1) % tabNames.length;
                setActiveTab(tabNames[nextIndex], false);
            }
        }

        const motionScale = prefersReducedMotion ? 0.3 : 1.0;
        hoverBoost = lerp(hoverBoost, pointer.hovered ? 1 : 0, 0.08);

        if (!isDragging) {
            dragOffsetX *= 0.90;
            dragOffsetY *= 0.90;
        }

        const idleAmp = 1 - hoverBoost;
        const idleRotX = Math.sin(elapsed * 0.85 * motionScale) * 2.1 * idleAmp;
        const idleRotY = Math.cos(elapsed * 0.65 * motionScale) * 2.8 * idleAmp;
        const targetFloatY = Math.sin(elapsed * 1.1 * motionScale) * 5.0 * idleAmp;
        curFloatY = lerp(curFloatY, targetFloatY, 0.09);
        const scrollShift = Math.min(window.scrollY / 700, 1) * 5;

        const isMobile = window.innerWidth < 640;
        const angleScale = isMobile ? 0.52 : 1.0;

        const targetRotX = (baseRotX + idleRotX) * angleScale + pointer.ny * 5.5 + dragOffsetX - scrollShift * 0.4;
        const targetRotY = (baseRotY + idleRotY) * angleScale + pointer.nx * 8.0 + dragOffsetY;
        const targetRotZ = baseRotZ * angleScale + pointer.nx * 1.0;

        curRotX = lerp(curRotX, targetRotX, 0.09);
        curRotY = lerp(curRotY, targetRotY, 0.09);
        curRotZ = lerp(curRotZ, targetRotZ, 0.09);

        const sinceClick = elapsed - clickPulseTime;
        const clickPulse = sinceClick >= 0 && sinceClick < 0.85
            ? Math.sin((sinceClick / 0.85) * Math.PI) * 0.38
            : 0;
        const targetExplode = 1 + hoverBoost * 0.22 + clickPulse;
        curExplode = lerp(curExplode, targetExplode, 0.11);

        curParallaxX = lerp(curParallaxX, pointer.nx, 0.09);
        curParallaxY = lerp(curParallaxY, -pointer.ny, 0.09);

        stage.style.transform =
            `translate3d(0, ${curFloatY.toFixed(2)}px, 0) rotateX(${curRotX.toFixed(2)}deg) rotateY(${curRotY.toFixed(2)}deg) rotateZ(${curRotZ.toFixed(2)}deg)`;

        for (const layer of layers) {
            const z = layer.baseZ * curExplode;
            const px = curParallaxX * layer.depth * 14;
            const py = curParallaxY * layer.depth * 10;
            layer.el.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, ${z.toFixed(2)}px)`;
        }

        if (sheen) {
            const sx = 50 + curParallaxX * 36 + Math.sin(elapsed * 0.65 * motionScale) * 14;
            const sy = 40 + curParallaxY * 32 + Math.cos(elapsed * 0.55 * motionScale) * 10;
            sheen.style.background =
                `radial-gradient(420px circle at ${sx.toFixed(1)}% ${sy.toFixed(1)}%, rgba(165, 180, 252, ${(0.12 + hoverBoost * 0.09).toFixed(3)}), rgba(34, 211, 238, 0.05) 36%, transparent 72%)`;
        }
    }

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', initHeroCanvas);
