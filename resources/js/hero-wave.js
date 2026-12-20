import * as THREE from 'three';

const WAVE_MATH_GLSL = /* glsl */ `
uniform float uTime;
uniform float uHover;
uniform vec2 uMouse;
uniform float uPulse;
uniform float uPulseAge;

struct WaveSample {
    float height;
    float crest;
    float radialFade;
};

WaveSample samplePrimaryWave(vec3 pos, vec2 gridNorm) {
    WaveSample res;

    // Silk-like multi-harmonic undulating surface
    float w1 = sin(pos.x * 1.05 + uTime * 0.90) * cos(pos.z * 0.90 - uTime * 0.62);
    float w2 = sin((pos.x + pos.z) * 0.78 - uTime * 0.72) * 0.58;
    float w3 = cos(pos.x * 1.75 - pos.z * 1.25 + uTime * 0.48) * 0.24;
    float baseWave = (w1 + w2 + w3) * 0.27;

    // Cursor magnetic elevation crest
    vec2 mouseXZ = uMouse * 2.55;
    float distToCursor = length(pos.xz - mouseXZ);
    float cursorCrest = exp(-distToCursor * distToCursor * 0.55) * (0.32 + uHover * 0.36);

    // Click concentric ripple
    float clickWave = sin(distToCursor * 6.0 - uPulseAge * 8.5) * exp(-distToCursor * 0.55) * uPulse * 0.28;

    res.height = baseWave + cursorCrest + clickWave;

    float r = length(gridNorm);
    res.radialFade = smoothstep(0.90, 0.22, r);
    res.crest = clamp(cursorCrest * 1.7 + max(0.0, clickWave) * 2.0, 0.0, 1.0);
    return res;
}
`;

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
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.set(0, 0.45, 5.75);
    camera.lookAt(0, 0.02, 0);

    const waveGroup = new THREE.Group();
    waveGroup.rotation.set(0.32, -0.46, -0.22);
    scene.add(waveGroup);

    const uniforms = {
        uTime: { value: 0 },
        uDpr: { value: dpr },
        uHover: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uPulse: { value: 0 },
        uPulseAge: { value: 10 },
    };

    const width = 6.6;
    const depth = 6.6;

    // ------------------------------------------------------------------
    // 1. Primary Particle Matrix (84 x 84 = 7,056 anti-aliased dots)
    // ------------------------------------------------------------------
    const cols = 84;
    const rows = 84;
    const count = cols * rows;
    const pPositions = new Float32Array(count * 3);
    const pGrid = new Float32Array(count * 2);

    let pIdx = 0;
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const u = c / (cols - 1) - 0.5;
            const v = r / (rows - 1) - 0.5;
            pPositions[pIdx * 3] = u * width;
            pPositions[pIdx * 3 + 1] = 0;
            pPositions[pIdx * 3 + 2] = v * depth;
            pGrid[pIdx * 2] = u * 2.0;
            pGrid[pIdx * 2 + 1] = v * 2.0;
            pIdx++;
        }
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    pointsGeo.setAttribute('aGrid', new THREE.BufferAttribute(pGrid, 2));

    const pointsMat = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: /* glsl */ `
            attribute vec2 aGrid;
            uniform float uDpr;
            ${WAVE_MATH_GLSL}
            varying float vElevation;
            varying float vRadialFade;
            varying float vCrest;

            void main() {
                WaveSample ws = samplePrimaryWave(position, aGrid);
                vec3 pos = vec3(position.x, position.y + ws.height, position.z);

                vRadialFade = ws.radialFade;
                vElevation = clamp((ws.height + 0.40) / 0.95, 0.0, 1.0);
                vCrest = ws.crest;

                vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
                gl_Position = projectionMatrix * mvPosition;

                float baseSize = mix(10.0, 20.0, vElevation) + vCrest * 11.0;
                gl_PointSize = baseSize * uDpr * (1.0 / -mvPosition.z);
            }
        `,
        fragmentShader: /* glsl */ `
            varying float vElevation;
            varying float vRadialFade;
            varying float vCrest;

            void main() {
                vec2 cxy = 2.0 * gl_PointCoord - 1.0;
                float dist = dot(cxy, cxy);
                if (dist > 1.0) discard;
                float alphaDot = smoothstep(1.0, 0.14, dist);

                vec3 colLow  = vec3(0.16, 0.19, 0.42);
                vec3 colMid  = vec3(0.39, 0.40, 0.95);
                vec3 colHigh = vec3(0.14, 0.82, 0.93);
                vec3 colPeak = vec3(0.94, 0.98, 1.00);

                vec3 color = mix(colLow, colMid, smoothstep(0.15, 0.56, vElevation));
                color = mix(color, colHigh, smoothstep(0.54, 0.95, vElevation));
                color = mix(color, colPeak, vCrest * 0.80);

                float alpha = alphaDot * vRadialFade * (0.28 + vElevation * 0.58 + vCrest * 0.35);
                gl_FragColor = vec4(color, alpha);
            }
        `,
    });

    const primaryPoints = new THREE.Points(pointsGeo, pointsMat);
    waveGroup.add(primaryPoints);

    // ------------------------------------------------------------------
    // 2. Topographic Glowing Contour Ribbons + Traveling Light Pulses
    // ------------------------------------------------------------------
    const lineRows = 36;
    const lineSegs = 96;
    const totalLineVerts = lineRows * lineSegs * 2;
    const lPositions = new Float32Array(totalLineVerts * 3);
    const lGrid = new Float32Array(totalLineVerts * 2);
    const lRowId = new Float32Array(totalLineVerts);

    let lPtr = 0;
    for (let r = 0; r < lineRows; r++) {
        const v = (r + 0.5) / lineRows - 0.5;
        const z = v * depth;
        for (let s = 0; s < lineSegs; s++) {
            const u0 = s / lineSegs - 0.5;
            const u1 = (s + 1) / lineSegs - 0.5;

            lPositions[lPtr * 3] = u0 * width;
            lPositions[lPtr * 3 + 1] = 0;
            lPositions[lPtr * 3 + 2] = z;
            lGrid[lPtr * 2] = u0 * 2.0;
            lGrid[lPtr * 2 + 1] = v * 2.0;
            lRowId[lPtr] = r;
            lPtr++;

            lPositions[lPtr * 3] = u1 * width;
            lPositions[lPtr * 3 + 1] = 0;
            lPositions[lPtr * 3 + 2] = z;
            lGrid[lPtr * 2] = u1 * 2.0;
            lGrid[lPtr * 2 + 1] = v * 2.0;
            lRowId[lPtr] = r;
            lPtr++;
        }
    }

    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute('position', new THREE.BufferAttribute(lPositions, 3));
    linesGeo.setAttribute('aGrid', new THREE.BufferAttribute(lGrid, 2));
    linesGeo.setAttribute('aRow', new THREE.BufferAttribute(lRowId, 1));

    const linesMat = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: /* glsl */ `
            attribute vec2 aGrid;
            attribute float aRow;
            ${WAVE_MATH_GLSL}
            varying float vElevation;
            varying float vRadialFade;
            varying float vCrest;
            varying float vU;
            varying float vRow;

            void main() {
                WaveSample ws = samplePrimaryWave(position, aGrid);
                vec3 pos = vec3(position.x, position.y + ws.height, position.z);

                vRadialFade = ws.radialFade;
                vElevation = clamp((ws.height + 0.40) / 0.95, 0.0, 1.0);
                vCrest = ws.crest;
                vU = aGrid.x * 0.5 + 0.5;
                vRow = aRow;

                gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
            }
        `,
        fragmentShader: /* glsl */ `
            uniform float uTime;
            varying float vElevation;
            varying float vRadialFade;
            varying float vCrest;
            varying float vU;
            varying float vRow;

            void main() {
                // Traveling light packets gliding smoothly along the wave ridges
                float phase1 = fract(uTime * 0.22 + vRow * 0.137);
                float phase2 = fract(uTime * 0.15 + vRow * 0.271 + 0.5);
                float d1 = abs(vU - phase1);
                float d2 = abs(vU - phase2);
                float travel1 = exp(-d1 * d1 * 180.0);
                float travel2 = exp(-d2 * d2 * 140.0) * 0.7;
                float ridgePulse = clamp(travel1 + travel2, 0.0, 1.0);

                vec3 baseIndigo = vec3(0.28, 0.30, 0.78);
                vec3 cyanCrest  = vec3(0.12, 0.78, 0.92);
                vec3 whitePulse = vec3(0.92, 0.98, 1.00);

                vec3 color = mix(baseIndigo, cyanCrest, smoothstep(0.35, 0.9, vElevation));
                color = mix(color, whitePulse, clamp(ridgePulse * 0.85 + vCrest * 0.6, 0.0, 1.0));

                float alpha = vRadialFade * (0.11 + vElevation * 0.18 + ridgePulse * 0.42 + vCrest * 0.25);
                gl_FragColor = vec4(color, alpha);
            }
        `,
    });

    const contourLines = new THREE.LineSegments(linesGeo, linesMat);
    waveGroup.add(contourLines);

    // ------------------------------------------------------------------
    // 3. Secondary Counter-Flowing Background Depth Wave (Upper-Right Depth)
    // ------------------------------------------------------------------
    const bgCols = 48;
    const bgRows = 48;
    const bgCount = bgCols * bgRows;
    const bgPos = new Float32Array(bgCount * 3);
    const bgGrid = new Float32Array(bgCount * 2);

    let bIdx = 0;
    for (let r = 0; r < bgRows; r++) {
        for (let c = 0; c < bgCols; c++) {
            const u = c / (bgCols - 1) - 0.5;
            const v = r / (bgRows - 1) - 0.5;
            bgPos[bIdx * 3] = u * 7.2;
            bgPos[bIdx * 3 + 1] = 0;
            bgPos[bIdx * 3 + 2] = v * 7.2;
            bgGrid[bIdx * 2] = u * 2.0;
            bgGrid[bIdx * 2 + 1] = v * 2.0;
            bIdx++;
        }
    }

    const bgGeo = new THREE.BufferGeometry();
    bgGeo.setAttribute('position', new THREE.BufferAttribute(bgPos, 3));
    bgGeo.setAttribute('aGrid', new THREE.BufferAttribute(bgGrid, 2));

    const bgMat = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexShader: /* glsl */ `
            attribute vec2 aGrid;
            uniform float uTime;
            uniform float uDpr;
            varying float vElev;
            varying float vFade;

            void main() {
                vec3 pos = position;
                float wave = sin(pos.x * 0.72 - uTime * 0.55) * cos(pos.z * 0.68 + uTime * 0.45) * 0.34
                           + cos((pos.x - pos.z) * 0.52 + uTime * 0.38) * 0.16;
                pos.y += wave;

                float r = length(aGrid);
                vFade = smoothstep(0.88, 0.20, r);
                vElev = clamp((wave + 0.45) / 0.9, 0.0, 1.0);

                vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
                gl_Position = projectionMatrix * mvPosition;
                gl_PointSize = mix(7.0, 14.0, vElev) * uDpr * (1.0 / -mvPosition.z);
            }
        `,
        fragmentShader: /* glsl */ `
            varying float vElev;
            varying float vFade;

            void main() {
                vec2 cxy = 2.0 * gl_PointCoord - 1.0;
                float dist = dot(cxy, cxy);
                if (dist > 1.0) discard;
                float alphaDot = smoothstep(1.0, 0.2, dist);

                vec3 color = mix(vec3(0.22, 0.18, 0.58), vec3(0.42, 0.40, 0.95), vElev);
                float alpha = alphaDot * vFade * (0.14 + vElev * 0.24);
                gl_FragColor = vec4(color, alpha);
            }
        `,
    });

    const secondaryWave = new THREE.Points(bgGeo, bgMat);
    secondaryWave.position.set(0.35, 0.68, -0.85);
    secondaryWave.rotation.set(-0.22, 0.35, 0.18);
    waveGroup.add(secondaryWave);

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
    let manualRotX = 0.32;
    let manualRotY = -0.46;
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
            pointer.nx = THREE.MathUtils.clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1) * 0.65;
            pointer.ny = THREE.MathUtils.clamp(-((e.clientY / window.innerHeight) * 2 - 1), -1, 1) * 0.65;
        }

        if (isDragging) {
            const dx = e.clientX - prevX;
            const dy = e.clientY - prevY;
            prevX = e.clientX;
            prevY = e.clientY;
            dragVelY = dx * 0.006;
            dragVelX = dy * 0.005;
            manualRotY += dragVelY;
            manualRotX = THREE.MathUtils.clamp(manualRotX + dragVelX, -0.25, 0.85);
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
            manualRotX = THREE.MathUtils.clamp(manualRotX + dragVelX, -0.25, 0.85);
            dragVelX *= 0.92;
            dragVelY *= 0.92;
        }

        const scrollTilt = Math.min(window.scrollY / 900, 1) * 0.22;
        const targetRotX = manualRotX - pointer.ny * 0.12 + scrollTilt;
        const targetRotY = manualRotY + pointer.nx * 0.18;

        waveGroup.rotation.x = THREE.MathUtils.lerp(waveGroup.rotation.x, targetRotX, 0.07);
        waveGroup.rotation.y = THREE.MathUtils.lerp(waveGroup.rotation.y, targetRotY, 0.07);

        renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', initHeroWave);
