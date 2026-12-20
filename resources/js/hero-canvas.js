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

    // Default Linear/Raycast 3/4 architectural perspective angle
    const baseRotX = 10.5;
    const baseRotY = -14.5;
    const baseRotZ = -1.2;

    const pointer = { nx: 0, ny: 0, hovered: false };
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragOffsetX = 0;
    let dragOffsetY = 0;

    let curRotX = baseRotX;
    let curRotY = baseRotY;
    let curRotZ = baseRotZ;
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

        const motionScale = prefersReducedMotion ? 0.3 : 1.0;
        hoverBoost = lerp(hoverBoost, pointer.hovered ? 1 : 0, 0.08);

        if (!isDragging) {
            dragOffsetX *= 0.90;
            dragOffsetY *= 0.90;
        }

        // Gentle idle perspective breathing + scroll subtle flatten
        const idleRotX = Math.sin(elapsed * 0.85 * motionScale) * 2.1;
        const idleRotY = Math.cos(elapsed * 0.65 * motionScale) * 2.8;
        const idleFloatY = Math.sin(elapsed * 1.1 * motionScale) * 5.5;
        const scrollShift = Math.min(window.scrollY / 700, 1) * 5;

        const isMobile = window.innerWidth < 640;
        const angleScale = isMobile ? 0.55 : 1.0;

        const targetRotX = (baseRotX + idleRotX) * angleScale + pointer.ny * 7.5 + dragOffsetX - scrollShift * 0.4;
        const targetRotY = (baseRotY + idleRotY) * angleScale + pointer.nx * 10.5 + dragOffsetY;
        const targetRotZ = baseRotZ * angleScale + pointer.nx * 1.2;

        curRotX = lerp(curRotX, targetRotX, 0.09);
        curRotY = lerp(curRotY, targetRotY, 0.09);
        curRotZ = lerp(curRotZ, targetRotZ, 0.09);

        // Tactile exploded Z-separation on hover & click
        const sinceClick = elapsed - clickPulseTime;
        const clickPulse = sinceClick >= 0 && sinceClick < 0.9
            ? Math.sin((sinceClick / 0.9) * Math.PI) * 0.42
            : 0;
        const targetExplode = 1 + hoverBoost * 0.24 + clickPulse;
        curExplode = lerp(curExplode, targetExplode, 0.11);

        curParallaxX = lerp(curParallaxX, pointer.nx, 0.09);
        curParallaxY = lerp(curParallaxY, -pointer.ny, 0.09);

        stage.style.transform =
            `translate3d(0, ${idleFloatY.toFixed(2)}px, 0) rotateX(${curRotX.toFixed(2)}deg) rotateY(${curRotY.toFixed(2)}deg) rotateZ(${curRotZ.toFixed(2)}deg)`;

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
