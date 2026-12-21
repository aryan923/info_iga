/**
 * Twin Outer-Routed SVG Horizon Light Beams
 * Emerges cleanly from the left & right outer edges of the black hole's horizontal wings
 * (never washing out the pitch-black shadow), routes strictly down the outer gutters with
 * graceful corner sweeps at each section boundary, and ignites continuous card border beams.
 */
function initHorizonWingBeams() {
    const wrap = document.getElementById('horizon-flow-wrap');
    const svg = document.getElementById('horizon-svg-beams');
    if (!wrap || !svg) return;

    const NS = 'http://www.w3.org/2000/svg';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sections = Array.from(wrap.querySelectorAll('.horizon-section'));

    let leftPaths = [];
    let rightPaths = [];
    let totalLen = 2000;
    let scrollProgress = 0;
    let smoothProgress = 0;

    function createEl(tag, attrs = {}) {
        const el = document.createElementNS(NS, tag);
        Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
        return el;
    }

    function buildGeometry() {
        const wrapRect = wrap.getBoundingClientRect();
        const w = Math.max(Math.round(wrapRect.width), 320);
        const topOverlap = 240; // rises up to meet the left & right tips of the black hole wings
        const h = Math.max(Math.round(wrapRect.height + topOverlap), 900);

        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
        svg.style.width = `${w}px`;
        svg.style.height = `${h}px`;
        svg.innerHTML = '';

        // Defs: crisp electric sapphire -> cyan -> ice gradient + tight clean blur filter
        const defs = createEl('defs');
        const grad = createEl('linearGradient', {
            id: 'hb-beam-grad',
            gradientUnits: 'userSpaceOnUse',
            x1: '0',
            y1: '0',
            x2: '0',
            y2: String(h),
        });
        [
            ['0%', 'rgba(186, 230, 253, 0)'],
            ['6%', '#7DD3FC'],
            ['22%', '#38BDF8'],
            ['52%', '#3B82F6'],
            ['80%', '#6366F1'],
            ['94%', '#38BDF8'],
            ['100%', 'rgba(56, 189, 248, 0)'],
        ].forEach(([offset, color]) => {
            grad.appendChild(createEl('stop', { offset, 'stop-color': color }));
        });
        defs.appendChild(grad);

        const headGrad = createEl('linearGradient', {
            id: 'hb-head-grad',
            gradientUnits: 'userSpaceOnUse',
            x1: '0',
            y1: '0',
            x2: '0',
            y2: String(h),
        });
        [
            ['0%', '#E0F2FE'],
            ['50%', '#7DD3FC'],
            ['100%', '#38BDF8'],
        ].forEach(([offset, color]) => {
            headGrad.appendChild(createEl('stop', { offset, 'stop-color': color }));
        });
        defs.appendChild(headGrad);

        const glowFilter = createEl('filter', { id: 'hb-tight-glow', filterUnits: 'userSpaceOnUse', x: '0', y: '0', width: String(w), height: String(h) });
        glowFilter.appendChild(createEl('feGaussianBlur', { stdDeviation: '5.5', result: 'blur' }));
        defs.appendChild(glowFilter);

        svg.appendChild(defs);

        // Compute outer gutter rails cleanly outside the max-w-7xl content container
        const isMobile = w < 768;
        const containerInner = wrap.querySelector('.max-w-7xl');
        const cRect = containerInner ? containerInner.getBoundingClientRect() : wrapRect;
        const contentLeft = Math.max(0, cRect.left - wrapRect.left);
        const contentRight = Math.min(w, cRect.right - wrapRect.left);

        const gutterLeft = isMobile ? 8 : Math.max(18, contentLeft - 14);
        const gutterRight = isMobile ? w - 8 : Math.min(w - 18, contentRight + 14);

        // Wing origin coordinates align with the outer glowing tips of the edge-on black hole
        const wingStartXLeft = isMobile ? w * 0.14 : Math.max(gutterLeft + 40, w * 0.5 - Math.min(w * 0.40, 560));
        const wingStartXRight = isMobile ? w * 0.86 : Math.min(gutterRight - 40, w * 0.5 + Math.min(w * 0.40, 560));

        // Gather Y coordinates of section tops inside SVG coordinate space
        const sectionYs = sections.map((sec) => {
            const sr = sec.getBoundingClientRect();
            return Math.round(sr.top - wrapRect.top + topOverlap);
        });

        const buildSidePath = (side) => {
            const isLeft = side === 'left';
            const startX = isLeft ? wingStartXLeft : wingStartXRight;
            const railX = isLeft ? gutterLeft : gutterRight;
            const notchDir = isLeft ? 1 : -1;
            const notchDepth = isMobile ? 0 : Math.min(34, Math.max(18, (contentRight - contentLeft) * 0.024));

            // 1. Graceful S-curve leaving the black hole's outer wingtip down into the outer gutter rail
            const yJoin = Math.max(topOverlap + 16, (sectionYs[0] || topOverlap) + 28);
            let d = `M ${startX.toFixed(1)} 72 `;
            d += `C ${startX.toFixed(1)} ${(72 + (yJoin - 72) * 0.55).toFixed(1)}, ${railX.toFixed(1)} ${(yJoin - 95).toFixed(1)}, ${railX.toFixed(1)} ${yJoin.toFixed(1)} `;

            // 2. Travel cleanly down the outer margin, sweeping inward subtly at each section junction (never crossing text!)
            for (let i = 1; i < sectionYs.length; i++) {
                const sy = sectionYs[i];
                if (!isMobile) {
                    const yAbove = Math.max(yJoin + 40, sy - 64);
                    const yPeak = sy + 4;
                    const yBelow = sy + 72;
                    d += `L ${railX.toFixed(1)} ${yAbove.toFixed(1)} `;
                    d += `C ${railX.toFixed(1)} ${(yAbove + 32).toFixed(1)}, ${(railX + notchDir * notchDepth).toFixed(1)} ${(yPeak - 28).toFixed(1)}, ${(railX + notchDir * notchDepth).toFixed(1)} ${yPeak.toFixed(1)} `;
                    d += `C ${(railX + notchDir * notchDepth).toFixed(1)} ${(yPeak + 30).toFixed(1)}, ${railX.toFixed(1)} ${(yBelow - 28).toFixed(1)}, ${railX.toFixed(1)} ${yBelow.toFixed(1)} `;
                } else {
                    d += `L ${railX.toFixed(1)} ${sy.toFixed(1)} `;
                }
            }

            // 3. Gently taper inward at bottom of #quick-enquiry
            const endY = h - 38;
            const endX = isLeft ? railX + (isMobile ? 0 : 120) : railX - (isMobile ? 0 : 120);
            d += `L ${railX.toFixed(1)} ${(endY - 120).toFixed(1)} `;
            d += `C ${railX.toFixed(1)} ${(endY - 40).toFixed(1)}, ${endX.toFixed(1)} ${(endY - 30).toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;
            return d;
        };

        const makeLayers = (d) => {
            const g = createEl('g', { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });

            // Base whisper rail
            const track = createEl('path', {
                d,
                stroke: 'rgba(56, 189, 248, 0.14)',
                'stroke-width': isMobile ? '1' : '1.25',
            });

            // Soft tight outer blue halo
            const halo = createEl('path', {
                d,
                stroke: 'url(#hb-beam-grad)',
                'stroke-width': isMobile ? '6' : '11',
                opacity: isMobile ? '0.42' : '0.62',
                filter: 'url(#hb-tight-glow)',
            });

            // Crisp razor beam core
            const core = createEl('path', {
                d,
                stroke: 'url(#hb-beam-grad)',
                'stroke-width': isMobile ? '1.5' : '2.2',
                opacity: '1',
            });

            // Bright leading ice-white comet segment
            const head = createEl('path', {
                d,
                stroke: 'url(#hb-head-grad)',
                'stroke-width': isMobile ? '2.5' : '3.6',
                opacity: '0.98',
                filter: 'url(#hb-tight-glow)',
            });

            g.appendChild(track);
            g.appendChild(halo);
            g.appendChild(core);
            g.appendChild(head);
            svg.appendChild(g);

            const len = core.getTotalLength();
            return { len, halo, core, head };
        };

        leftPaths = [makeLayers(buildSidePath('left'))];
        rightPaths = [makeLayers(buildSidePath('right'))];
        totalLen = Math.max(leftPaths[0].len, rightPaths[0].len, 100);

        [...leftPaths, ...rightPaths].forEach(({ len, halo, core, head }) => {
            halo.style.strokeDasharray = `${len}`;
            core.style.strokeDasharray = `${len}`;
            head.style.strokeDasharray = `220 ${len + 300}`;
        });

        applyProgress(prefersReducedMotion ? 1 : smoothProgress);
    }

    function applyProgress(p) {
        const clamped = Math.max(0, Math.min(1, p));
        [...leftPaths, ...rightPaths].forEach(({ len, halo, core, head }) => {
            const drawOffset = len * (1 - clamped);
            halo.style.strokeDashoffset = `${drawOffset.toFixed(1)}`;
            core.style.strokeDashoffset = `${drawOffset.toFixed(1)}`;
            if (prefersReducedMotion || clamped <= 0.01 || clamped >= 0.995) {
                head.style.opacity = '0';
            } else {
                head.style.opacity = '0.98';
                head.style.strokeDashoffset = `${(-len * clamped + 120).toFixed(1)}`;
            }
        });
    }

    const updateScrollTarget = () => {
        const rect = wrap.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const total = Math.max(rect.height - vh * 0.15, 1);
        const passed = vh * 0.96 - rect.top;
        scrollProgress = Math.max(0, Math.min(1, passed / total));

        // Deterministic activation guarantees outer beams + card border beams always ignite when visible
        sections.forEach((sec) => {
            const sr = sec.getBoundingClientRect();
            const isLit = sr.top < vh * 0.94;
            sec.classList.toggle('is-horizon-lit', isLit);
        });
    };

    buildGeometry();
    updateScrollTarget();
    smoothProgress = scrollProgress;
    applyProgress(smoothProgress);

    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    let resizeTimer;
    const onResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(buildGeometry, 120);
    };
    window.addEventListener('resize', onResize);

    if (prefersReducedMotion) {
        applyProgress(1);
        return;
    }

    let rafId = null;
    function tick() {
        rafId = requestAnimationFrame(tick);
        if (document.hidden) return;
        const diff = scrollProgress - smoothProgress;
        if (Math.abs(diff) > 0.0005) {
            smoothProgress += diff * 0.35;
            applyProgress(smoothProgress);
        }
    }
    rafId = requestAnimationFrame(tick);
    window.addEventListener('beforeunload', () => {
        if (rafId) cancelAnimationFrame(rafId);
    });
}

document.addEventListener('DOMContentLoaded', initHorizonWingBeams);
