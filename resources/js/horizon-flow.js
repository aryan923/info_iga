/**
 * Volumetric Blue Horizon Light Stream (Option A)
 * Lightweight Canvas 2D renderer — casts soft glowing sapphire/cyan plasma ribbons,
 * black-hole spillover flares, and drifting starlight particles from #work down
 * through #capabilities, #services, and #quick-enquiry. Zero extra WebGL context.
 */
function initHorizonStreamCanvas() {
    const wrap = document.getElementById('horizon-flow-wrap');
    const canvas = document.getElementById('horizon-stream-canvas');
    if (!wrap || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Seeded cosmic starlight motes carried gently downward from the black hole
    const PARTICLE_COUNT = 54;
    const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
        const seed = (i * 9301 + 49297) % 233280;
        const r1 = seed / 233280;
        const r2 = ((i * 7919 + 12347) % 233280) / 233280;
        const r3 = ((i * 3571 + 29173) % 233280) / 233280;
        return {
            xRatio: 0.14 + r1 * 0.72,
            yRatio: r2,
            size: 1.0 + r3 * 2.1,
            speed: 0.008 + r3 * 0.018,
            driftAmp: 12 + r1 * 34,
            driftFreq: 0.4 + r2 * 0.9,
            phase: r1 * Math.PI * 2,
            alpha: 0.25 + r3 * 0.55,
            hue: i % 3 === 0 ? '186, 230, 253' : (i % 3 === 1 ? '56, 189, 248' : '129, 140, 248'),
        };
    });

    let width = 1440;
    let height = 2600;
    let dpr = 1;
    let isVisible = true;

    // Tiny 1/4-res offscreen buffer for silky Gaussian-blurred ribbons (16x faster, identical nebula glow!)
    const glowCanvas = document.createElement('canvas');
    const gctx = glowCanvas.getContext('2d');
    const GLOW_SCALE = 0.25;

    function resize() {
        const rect = wrap.getBoundingClientRect();
        width = Math.max(Math.round(rect.width), 320);
        // Extend canvas 280px upward behind the bottom edge of #work so the plume truly originates inside the black hole
        height = Math.max(Math.round(rect.height + 280), 900);
        dpr = Math.min(window.devicePixelRatio || 1, 1.25);

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        glowCanvas.width = Math.max(120, Math.round(width * GLOW_SCALE));
        glowCanvas.height = Math.max(240, Math.round(height * GLOW_SCALE));
        if (gctx) {
            gctx.setTransform(GLOW_SCALE, 0, 0, GLOW_SCALE, 0, 0);
        }
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    // Track scroll progress smoothly across #horizon-flow-wrap
    let scrollProgress = 0;
    let smoothProgress = 0;
    const updateScrollTarget = () => {
        const rect = wrap.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const total = rect.height + vh * 0.4;
        const passed = vh * 0.95 - rect.top;
        scrollProgress = Math.max(0, Math.min(1, passed / Math.max(total, 1)));
    };
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    updateScrollTarget();

    new IntersectionObserver(
        (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
        },
        { rootMargin: '360px 0px 200px 0px' }
    ).observe(wrap);

    function drawSoftRibbon(targetCtx, time, opts) {
        const {
            xBase,
            amp1,
            amp2,
            freq1,
            freq2,
            phase,
            lineWidth,
            colorStops,
            alphaScale,
        } = opts;

        const steps = 36;
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const y = t * height;
            const spread = Math.min(1, Math.pow(t * 2.2, 0.85));
            const x =
                width * xBase +
                Math.sin(t * Math.PI * freq1 + time * 0.28 + phase) * width * amp1 * spread +
                Math.cos(t * Math.PI * freq2 - time * 0.19 + phase * 1.4) * width * amp2 * spread;
            pts.push({ x, y });
        }

        const grad = targetCtx.createLinearGradient(0, 0, 0, height);
        colorStops.forEach(([stop, color]) => grad.addColorStop(stop, color));

        targetCtx.save();
        targetCtx.globalCompositeOperation = 'lighter';
        targetCtx.globalAlpha = alphaScale;
        targetCtx.lineCap = 'round';
        targetCtx.lineJoin = 'round';
        targetCtx.strokeStyle = grad;
        targetCtx.lineWidth = lineWidth;

        targetCtx.beginPath();
        targetCtx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length - 1; i++) {
            const mx = (pts[i].x + pts[i + 1].x) * 0.5;
            const my = (pts[i].y + pts[i + 1].y) * 0.5;
            targetCtx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
        }
        const last = pts[pts.length - 1];
        targetCtx.lineTo(last.x, last.y);
        targetCtx.stroke();
        targetCtx.restore();
    }

    function drawFrame(time) {
        ctx.clearRect(0, 0, width, height);

        if (gctx) {
            gctx.clearRect(0, 0, width, height);
            gctx.save();
            gctx.globalCompositeOperation = 'lighter';
            gctx.filter = 'blur(14px)';

            // 1. Massive black-hole spillover plume descending cleanly into #capabilities
            const plumeY = 260;
            const plumeR = Math.min(width * 0.58, 760);
            const outerPlume = gctx.createRadialGradient(
                width * 0.5, plumeY, 18,
                width * 0.5, plumeY + 110, plumeR
            );
            outerPlume.addColorStop(0, 'rgba(125, 211, 252, 0.34)');
            outerPlume.addColorStop(0.28, 'rgba(56, 189, 248, 0.22)');
            outerPlume.addColorStop(0.56, 'rgba(37, 99, 235, 0.12)');
            outerPlume.addColorStop(0.84, 'rgba(79, 70, 229, 0.04)');
            outerPlume.addColorStop(1, 'rgba(0, 0, 0, 0)');
            gctx.fillStyle = outerPlume;
            gctx.fillRect(0, 0, width, plumeY + plumeR);

            // Soft vertical volumetric light plume radiating downward smoothly from black hole
            const plumeW = Math.min(width * 0.42, 540);
            const coneGrad = gctx.createLinearGradient(0, 90, 0, 980);
            coneGrad.addColorStop(0, 'rgba(125, 211, 252, 0.0)');
            coneGrad.addColorStop(0.22, 'rgba(56, 189, 248, 0.28)');
            coneGrad.addColorStop(0.52, 'rgba(37, 99, 235, 0.14)');
            coneGrad.addColorStop(0.84, 'rgba(79, 70, 229, 0.04)');
            coneGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            gctx.fillStyle = coneGrad;
            gctx.beginPath();
            gctx.ellipse(width * 0.5, 420, plumeW * 0.72, 340, 0, 0, Math.PI * 2);
            gctx.fill();

            // 2. Flowing wide volumetric S-curve plasma ribbons
            const ribbonGlow = 0.85 + Math.sin(time * 0.55) * 0.10;
            const wFactor = Math.max(0.65, Math.min(1.15, width / 1280));

            drawSoftRibbon(gctx, time, {
                xBase: 0.5,
                amp1: 0.18,
                amp2: 0.06,
                freq1: 2.0,
                freq2: 3.4,
                phase: 0.0,
                lineWidth: 380 * wFactor,
                alphaScale: 0.34 * ribbonGlow,
                colorStops: [
                    [0.0, 'rgba(0,0,0,0)'],
                    [0.14, 'rgba(29, 78, 216, 0.80)'],
                    [0.42, 'rgba(37, 99, 235, 0.58)'],
                    [0.72, 'rgba(67, 56, 202, 0.48)'],
                    [0.92, 'rgba(56, 189, 248, 0.36)'],
                    [1.0, 'rgba(0,0,0,0)'],
                ],
            });

            drawSoftRibbon(gctx, time, {
                xBase: 0.5,
                amp1: -0.22,
                amp2: 0.08,
                freq1: 2.4,
                freq2: 3.9,
                phase: 1.5,
                lineWidth: 220 * wFactor,
                alphaScale: 0.28 * ribbonGlow,
                colorStops: [
                    [0.0, 'rgba(0,0,0,0)'],
                    [0.16, 'rgba(56, 189, 248, 0.82)'],
                    [0.46, 'rgba(14, 165, 233, 0.52)'],
                    [0.76, 'rgba(99, 102, 241, 0.44)'],
                    [0.94, 'rgba(56, 189, 248, 0.30)'],
                    [1.0, 'rgba(0,0,0,0)'],
                ],
            });

            drawSoftRibbon(gctx, time, {
                xBase: 0.5,
                amp1: 0.14,
                amp2: -0.06,
                freq1: 2.1,
                freq2: 4.1,
                phase: 0.4,
                lineWidth: 100 * wFactor,
                alphaScale: 0.22 * ribbonGlow,
                colorStops: [
                    [0.0, 'rgba(0,0,0,0)'],
                    [0.15, 'rgba(186, 230, 253, 0.84)'],
                    [0.38, 'rgba(125, 211, 252, 0.48)'],
                    [0.72, 'rgba(96, 165, 250, 0.36)'],
                    [0.92, 'rgba(129, 140, 248, 0.26)'],
                    [1.0, 'rgba(0,0,0,0)'],
                ],
            });

            // 3. Scroll-reactive traveling energy wave blooming behind active viewport section
            const waveY = 300 + smoothProgress * (height - 420);
            const waveR = Math.min(width * 0.52, 680);
            const waveGrad = gctx.createRadialGradient(
                width * 0.5 + Math.sin(smoothProgress * Math.PI * 2.2) * width * 0.12,
                waveY,
                10,
                width * 0.5,
                waveY,
                waveR
            );
            waveGrad.addColorStop(0, 'rgba(125, 211, 252, 0.24)');
            waveGrad.addColorStop(0.38, 'rgba(56, 189, 248, 0.12)');
            waveGrad.addColorStop(0.76, 'rgba(79, 70, 229, 0.04)');
            waveGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
            gctx.fillStyle = waveGrad;
            gctx.fillRect(0, Math.max(0, waveY - waveR), width, waveR * 2);

            gctx.filter = 'none';
            gctx.restore();

            // Upscale blurred nebula smoothly onto full-res canvas with zero aliasing
            ctx.save();
            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(glowCanvas, 0, 0, width, height);
            ctx.restore();
        }

        // 4. Drifting luminous blue cosmic dust / starlight particles from the black hole
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            const yProg = prefersReducedMotion ? p.yRatio : (p.yRatio + time * p.speed) % 1.0;
            const y = yProg * height;
            const x = width * p.xRatio + Math.sin(time * p.driftFreq + p.phase) * p.driftAmp;
            const edgeFade = Math.sin(Math.min(1, yProg) * Math.PI);
            const twinkle = 0.72 + 0.28 * Math.sin(time * 2.1 + p.phase * 3.0);
            const a = p.alpha * edgeFade * twinkle;
            if (a < 0.02) continue;

            const glowR = p.size * 3.6;
            const g = ctx.createRadialGradient(x, y, 0, x, y, glowR);
            g.addColorStop(0, `rgba(224, 242, 254, ${Math.min(1, a * 1.1)})`);
            g.addColorStop(0.35, `rgba(${p.hue}, ${a * 0.55})`);
            g.addColorStop(1, 'rgba(0, 0, 0, 0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(x, y, glowR, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    if (prefersReducedMotion) {
        smoothProgress = 0.5;
        drawFrame(0);
        return;
    }

    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now = performance.now()) {
        requestAnimationFrame(animate);
        if (!isVisible || document.hidden) {
            lastTime = now;
            return;
        }
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        elapsed += dt;
        smoothProgress += (scrollProgress - smoothProgress) * 0.08;
        drawFrame(elapsed);
    }

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', initHorizonStreamCanvas);
