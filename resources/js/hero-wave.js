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

    float w1 = sin(pos.x * 0.95 + uTime * 0.85) * cos(pos.z * 0.82 - uTime * 0.58);
    float w2 = sin((pos.x + pos.z) * 0.72 - uTime * 0.68) * 0.58;
    float w3 = cos(pos.x * 1.60 - pos.z * 1.15 + uTime * 0.45) * 0.24;
    float baseWave = (w1 + w2 + w3) * 0.30;

    // Cursor magnetic elevation crest across the full hero
    vec2 mouseXZ = uMouse * 3.4;
    float distToCursor = length(pos.xz - mouseXZ);
    float cursorCrest = exp(-distToCursor * distToCursor * 0.38) * (0.34 + uHover * 0.32);

    // Click concentric ripple
    float clickWave = sin(distToCursor * 5.2 - uPulseAge * 8.5) * exp(-distToCursor * 0.45) * uPulse * 0.30;

    res.height = baseWave + cursorCrest + clickWave;

    // Smooth elliptical fade so wave fades gently toward left headline and outer canvas edges
    float r = length(vec2(gridNorm.x * 0.92, gridNorm.y * 1.04));
    res.radialFade = smoothstep(0.96, 0.20, r);
    res.crest = clamp(cursorCrest * 1.6 + max(0.0, clickWave) * 2.0, 0.0, 1.0);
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
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    camera.position.set(0, 0.55, 6.2);
    camera.lookAt(0, 0.0, 0);

    // Positioned toward the right half of the full-bleed hero while bleeding softly across center
    const waveGroup = new THREE.Group();
    waveGroup.position.set(1.55, -0.15, 0);
    waveGroup.rotation.set(0.30, -0.44, -0.18);
    scene.add(waveGroup);

    const uniforms = {
        uTime: { value: 0 },
        uDpr: { value: dpr },
        uHover: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.25, 0) },
        uPulse: { value: 0 },
        uPulseAge: { value: 10 },
    };

    const width = 9.4;
    const depth = 8.4;

    // 1. Primary Particle Matrix (90 x 80 = 7,200 points)
    const cols = 90;
    const rows = 80;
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
                vElevation = clamp((ws.height + 0.42) / 1.0, 0.0, 1.0);
                vCrest = ws.crest;

                vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
                gl_Position = projectionMatrix * mvPosition;

                float baseSize = mix(10.0, 21.0, vElevation) + vCrest * 11.0;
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

                float alpha = alphaDot * vRadialFade * (0.28 + vElevation * 0.58 + vCrest * 0.34);
                gl_FragColor = vec4(color, alpha);
            }
        `,
    });

    waveGroup.add(new THREE.Points(pointsGeo, pointsMat));

    // 2. Topographic Contour Ribbons + Traveling Ridge Pulses
    const lineRows = 40;
    const lineSegs = 104;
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
                vElevation = clamp((ws.height + 0.42) / 1.0, 0.0, 1.0);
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
                float phase1 = fract(uTime * 0.20 + vRow * 0.137);
                float phase2 = fract(uTime * 0.14 + vRow * 0.271 + 0.5);
                float d1 = abs(vU - phase1);
                float d2 = abs(vU - phase2);
                float ridgePulse = clamp(exp(-d1 * d1 * 180.0) + exp(-d2 * d2 * 140.0) * 0.7, 0.0, 1.0);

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

    waveGroup.add(new THREE.LineSegments(linesGeo, linesMat));

    // 3. Secondary Counter-Flowing Depth Wave
    const bgCols = 52;
    const bgRows = 52;
    const bgCount = bgCols * bgRows;
    const bgPos = new Float32Array(bgCount * 3);
    const bgGrid = new Float32Array(bgCount * 2);

    let bIdx = 0;
    for (let r = 0; r < bgRows; r++) {
        for (let c = 0; c < bgCols; c++) {
            const u = c / (bgCols - 1) - 0.5;
            const v = r / (bgRows - 1) - 0.5;
            bgPos[bIdx * 3] = u * 9.8;
            bgPos[bIdx * 3 + 1] = 0;
            bgPos[bIdx * 3 + 2] = v * 9.0;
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
                float wave = sin(pos.x * 0.68 - uTime * 0.52) * cos(pos.z * 0.64 + uTime * 0.42) * 0.36
                           + cos((pos.x - pos.z) * 0.48 + uTime * 0.35) * 0.18;
                pos.y += wave;

                float r = length(aGrid);
                vFade = smoothstep(0.92, 0.22, r);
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
                float alpha = alphaDot * vFade * (0.14 + vElev * 0.22);
                gl_FragColor = vec4(color, alpha);
            }
        `,
    });

    const secondaryWave = new THREE.Points(bgGeo, bgMat);
    secondaryWave.position.set(0.25, 0.72, -1.0);
    secondaryWave.rotation.set(-0.20, 0.34, 0.16);
    waveGroup.add(secondaryWave);

    function resize() {
        const widthPx = container.clientWidth || window.innerWidth;
        const heightPx = container.clientHeight || 560;
        camera.aspect = widthPx / heightPx;
        camera.updateProjectionMatrix();
        renderer.setSize(widthPx, heightPx, false);

        // Center wave symmetrically on mobile, offset right on desktop
        if (window.innerWidth < 1024) {
            waveGroup.position.x = 0.0;
            waveGroup.position.y = -0.35;
        } else {
            waveGroup.position.x = 1.55;
            waveGroup.position.y = -0.15;
        }
    }
    resize();
    new ResizeObserver(resize).observe(container);

    const heroSection = container.closest('section') || container;
    const pointer = { nx: 0.25, ny: 0.0, hovered: false };
    let pulseAge = 10;
    let pulseStrength = 0;

    heroSection.addEventListener('pointerenter', () => {
        pointer.hovered = true;
    });

    heroSection.addEventListener('pointerleave', () => {
        pointer.hovered = false;
    });

    heroSection.addEventListener('pointerdown', () => {
        pulseAge = 0;
        pulseStrength = 1;
    });

    window.addEventListener('pointermove', (e) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = -((e.clientY / window.innerHeight) * 2 - 1);
        pointer.nx = THREE.MathUtils.clamp(nx, -1.1, 1.1);
        pointer.ny = THREE.MathUtils.clamp(ny, -1.1, 1.1);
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

        uniforms.uTime.value += dt * (1.0 + uniforms.uHover.value * 0.22) * baseIdleMult;
        uniforms.uHover.value = THREE.MathUtils.lerp(uniforms.uHover.value, pointer.hovered ? 1.0 : 0.0, 0.07);
        uniforms.uMouse.value.x = THREE.MathUtils.lerp(uniforms.uMouse.value.x, pointer.nx, 0.09);
        uniforms.uMouse.value.y = THREE.MathUtils.lerp(uniforms.uMouse.value.y, -pointer.ny, 0.09);

        pulseAge += dt;
        pulseStrength = THREE.MathUtils.lerp(pulseStrength, 0.0, 0.045);
        uniforms.uPulseAge.value = pulseAge;
        uniforms.uPulse.value = pulseStrength;

        const scrollTilt = Math.min(window.scrollY / 900, 1) * 0.20;
        const targetRotX = 0.30 - pointer.ny * 0.09 + scrollTilt;
        const targetRotY = -0.44 + pointer.nx * 0.14;

        waveGroup.rotation.x = THREE.MathUtils.lerp(waveGroup.rotation.x, targetRotX, 0.06);
        waveGroup.rotation.y = THREE.MathUtils.lerp(waveGroup.rotation.y, targetRotY, 0.06);

        renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', initHeroWave);
