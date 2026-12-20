import * as THREE from 'three';

function initHeroWave() {
    const container = document.getElementById('hero-wave-container');
    const canvas = document.getElementById('hero-wave');
    if (!container || !canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: true,
            powerPreference: 'high-performance',
        });
    } catch (e) {
        return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.set(0, 0.85, 5.4);
    camera.lookAt(0, -0.05, 0);

    // 76 x 76 = 5,776 points arranged in a clean architectural plane
    const cols = 76;
    const rows = 76;
    const count = cols * rows;
    const width = 5.4;
    const depth = 5.4;

    const positions = new Float32Array(count * 3);
    const gridCoords = new Float32Array(count * 2);

    let idx = 0;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const u = c / (cols - 1) - 0.5;
            const v = r / (rows - 1) - 0.5;
            positions[idx * 3] = u * width;
            positions[idx * 3 + 1] = 0;
            positions[idx * 3 + 2] = v * depth;
            gridCoords[idx * 2] = u * 2.0;     // -1 .. 1
            gridCoords[idx * 2 + 1] = v * 2.0; // -1 .. 1
            idx++;
        }
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aGrid', new THREE.BufferAttribute(gridCoords, 2));

    const uniforms = {
        uTime: { value: 0 },
        uDpr: { value: dpr },
        uHover: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uPulse: { value: 0 },
        uPulseAge: { value: 10 },
    };

    const material = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: /* glsl */ `
            attribute vec2 aGrid;
            uniform float uTime;
            uniform float uDpr;
            uniform float uHover;
            uniform vec2 uMouse;
            uniform float uPulse;
            uniform float uPulseAge;

            varying float vElevation;
            varying float vRadialFade;
            varying float vCrest;

            void main() {
                vec3 pos = position;

                // Smooth silk-like multi-wave field
                float w1 = sin(pos.x * 1.15 + uTime * 0.95) * cos(pos.z * 0.95 - uTime * 0.65);
                float w2 = sin((pos.x + pos.z) * 0.85 - uTime * 0.75) * 0.55;
                float w3 = cos(pos.x * 1.9 - pos.z * 1.4 + uTime * 0.5) * 0.22;
                float baseWave = (w1 + w2 + w3) * 0.24;

                // Cursor magnetic crest
                vec2 mouseXZ = uMouse * 2.2;
                float distToCursor = length(pos.xz - mouseXZ);
                float cursorCrest = exp(-distToCursor * distToCursor * 0.72) * (0.28 + uHover * 0.32);

                // Click concentric ripple
                float clickWave = sin(distToCursor * 6.5 - uPulseAge * 8.5) * exp(-distToCursor * 0.65) * uPulse * 0.26;

                pos.y += baseWave + cursorCrest + clickWave;

                // Radial mask so outer edges fade softly into #000000
                float r = length(aGrid);
                vRadialFade = smoothstep(1.05, 0.32, r);
                vElevation = clamp((pos.y + 0.35) / 0.85, 0.0, 1.0);
                vCrest = clamp(cursorCrest * 1.8 + max(0.0, clickWave) * 2.2, 0.0, 1.0);

                vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
                gl_Position = projectionMatrix * mvPosition;

                float baseSize = mix(11.0, 21.0, vElevation) + vCrest * 10.0;
                gl_PointSize = baseSize * uDpr * (1.0 / -mvPosition.z);
            }
        `,
        fragmentShader: /* glsl */ `
            varying float vElevation;
            varying float vRadialFade;
            varying float vCrest;

            void main() {
                // Crisp circular anti-aliased dot
                vec2 cxy = 2.0 * gl_PointCoord - 1.0;
                float dist = dot(cxy, cxy);
                if (dist > 1.0) discard;
                float alphaDot = smoothstep(1.0, 0.15, dist);

                vec3 colLow = vec3(0.18, 0.21, 0.45);   // Muted slate-indigo troughs
                vec3 colMid = vec3(0.39, 0.40, 0.95);   // Indigo #6366F1
                vec3 colHigh = vec3(0.15, 0.82, 0.93);  // Cyan #06B6D4
                vec3 colPeak = vec3(0.92, 0.97, 1.00);  // Crisp white-cyan peaks

                vec3 color = mix(colLow, colMid, smoothstep(0.15, 0.58, vElevation));
                color = mix(color, colHigh, smoothstep(0.55, 0.95, vElevation));
                color = mix(color, colPeak, vCrest * 0.78);

                float alpha = alphaDot * vRadialFade * (0.28 + vElevation * 0.55 + vCrest * 0.35);
                gl_FragColor = vec4(color, alpha);
            }
        `,
    });

    const wavePoints = new THREE.Points(geometry, material);
    wavePoints.rotation.set(0.18, -0.45, -0.14);
    scene.add(wavePoints);

    // Resize handling
    function resize() {
        const widthPx = container.clientWidth || 500;
        const heightPx = container.clientHeight || 460;
        camera.aspect = widthPx / heightPx;
        camera.updateProjectionMatrix();
        renderer.setSize(widthPx, heightPx, false);
    }
    resize();
    new ResizeObserver(resize).observe(container);

    // Pointer interaction
    const pointer = { nx: 0, ny: 0, hovered: false };
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragVelX = 0;
    let dragVelY = 0;
    let manualRotX = 0.18;
    let manualRotY = -0.45;
    let pulseAge = 10;
    let pulseStrength = 0;

    container.addEventListener('pointerenter', () => {
        pointer.hovered = true;
    });

    container.addEventListener('pointerleave', () => {
        pointer.hovered = false;
        isDragging = false;
    });

    container.addEventListener('pointerdown', (e) => {
        isDragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
        pulseAge = 0;
        pulseStrength = 1;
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
            e.clientX >= rect.left - 80 &&
            e.clientX <= rect.right + 80 &&
            e.clientY >= rect.top - 80 &&
            e.clientY <= rect.bottom + 80
        ) {
            const insideX = (e.clientX - rect.left) / rect.width;
            const insideY = (e.clientY - rect.top) / rect.height;
            pointer.nx = THREE.MathUtils.clamp(insideX * 2 - 1, -1.2, 1.2);
            pointer.ny = THREE.MathUtils.clamp(-(insideY * 2 - 1), -1.2, 1.2);
        } else {
            pointer.nx = THREE.MathUtils.clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1) * 0.6;
            pointer.ny = THREE.MathUtils.clamp(-((e.clientY / window.innerHeight) * 2 - 1), -1, 1) * 0.6;
        }

        if (isDragging) {
            const dx = e.clientX - prevX;
            const dy = e.clientY - prevY;
            prevX = e.clientX;
            prevY = e.clientY;
            dragVelY = dx * 0.006;
            dragVelX = dy * 0.005;
            manualRotY += dragVelY;
            manualRotX = THREE.MathUtils.clamp(manualRotX + dragVelX, -0.35, 0.75);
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

    function animate(now = performance.now()) {
        requestAnimationFrame(animate);
        if (!isVisible) {
            lastTime = now;
            return;
        }

        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        const baseIdleMult = prefersReducedMotion ? 0.4 : 1.0;

        uniforms.uTime.value += dt * (1.0 + uniforms.uHover.value * 0.25) * baseIdleMult;
        uniforms.uHover.value = THREE.MathUtils.lerp(uniforms.uHover.value, pointer.hovered ? 1.0 : 0.0, 0.07);
        uniforms.uMouse.value.x = THREE.MathUtils.lerp(uniforms.uMouse.value.x, pointer.nx, 0.1);
        uniforms.uMouse.value.y = THREE.MathUtils.lerp(uniforms.uMouse.value.y, -pointer.ny, 0.1);

        pulseAge += dt;
        pulseStrength = THREE.MathUtils.lerp(pulseStrength, 0.0, 0.045);
        uniforms.uPulseAge.value = pulseAge;
        uniforms.uPulse.value = pulseStrength;

        if (!isDragging) {
            manualRotY += dragVelY;
            manualRotX = THREE.MathUtils.clamp(manualRotX + dragVelX, -0.35, 0.75);
            dragVelX *= 0.92;
            dragVelY *= 0.92;
        }

        const scrollTilt = Math.min(window.scrollY / 900, 1) * 0.25;
        const targetRotX = manualRotX - pointer.ny * 0.12 + scrollTilt;
        const targetRotY = manualRotY + pointer.nx * 0.18;

        wavePoints.rotation.x = THREE.MathUtils.lerp(wavePoints.rotation.x, targetRotX, 0.07);
        wavePoints.rotation.y = THREE.MathUtils.lerp(wavePoints.rotation.y, targetRotY, 0.07);

        renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', initHeroWave);
