import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

function createDarkStudioEnv() {
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x020308);

    // Thin architectural light strips for crisp specular streaks instead of flat white glare
    const stripGeo = new THREE.PlaneGeometry(0.45, 9);
    const coolStrip = new THREE.Mesh(stripGeo, new THREE.MeshBasicMaterial({ color: 0xdbeafe, side: THREE.DoubleSide }));
    coolStrip.position.set(5, 3, 4);
    coolStrip.lookAt(0, 0, 0);
    envScene.add(coolStrip);

    const indigoStrip = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 8), new THREE.MeshBasicMaterial({ color: 0x6366f1, side: THREE.DoubleSide }));
    indigoStrip.position.set(-5, 2, 3);
    indigoStrip.lookAt(0, 0, 0);
    envScene.add(indigoStrip);

    const cyanStrip = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 7), new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide }));
    cyanStrip.position.set(0, -5, 4);
    cyanStrip.lookAt(0, 0, 0);
    envScene.add(cyanStrip);

    const rimStrip = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 6), new THREE.MeshBasicMaterial({ color: 0x818cf8, side: THREE.DoubleSide }));
    rimStrip.position.set(0, 5, -5);
    rimStrip.lookAt(0, 0, 0);
    envScene.add(rimStrip);

    return envScene;
}

function initHeroBlades() {
    const container = document.getElementById('hero-blades-container');
    const canvas = document.getElementById('hero-blades');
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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();

    // Custom dark studio light-strip environment for sleek smoked-glass streaks
    const pmrem = new THREE.PMREMGenerator(renderer);
    const darkEnv = createDarkStudioEnv();
    scene.environment = pmrem.fromScene(darkEnv, 0.06).texture;

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.set(0, 0, 6.5);

    const keyLight = new THREE.DirectionalLight(0xe2e8f0, 1.45);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa5b4fc, 1.35);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    const indigoLight = new THREE.PointLight(0x6366f1, 14, 14, 1.6);
    indigoLight.position.set(1.8, 1.4, 2.8);
    scene.add(indigoLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 10, 14, 1.6);
    cyanLight.position.set(-1.8, -1.2, 2.6);
    scene.add(cyanLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Sleek tall beveled blade geometry (narrower proportions to avoid adjacent clipping)
    const bladeGeo = new RoundedBoxGeometry(1.52, 2.28, 0.055, 4, 0.024);
    const edgeGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.51, 2.27, 0.056));

    const smokedGlassMat = new THREE.MeshPhysicalMaterial({
        color: 0x090c16,
        metalness: 0.18,
        roughness: 0.10,
        transmission: 0.48,
        thickness: 0.4,
        ior: 1.46,
        clearcoat: 0.85,
        clearcoatRoughness: 0.08,
        envMapIntensity: 0.95,
        transparent: true,
        opacity: 0.92,
    });

    const obsidianMetalMat = new THREE.MeshPhysicalMaterial({
        color: 0x07080d,
        metalness: 0.86,
        roughness: 0.28,
        clearcoat: 0.55,
        clearcoatRoughness: 0.12,
        envMapIntensity: 0.9,
    });

    const indigoTintedGlassMat = new THREE.MeshPhysicalMaterial({
        color: 0x0e1226,
        metalness: 0.22,
        roughness: 0.10,
        transmission: 0.42,
        thickness: 0.4,
        ior: 1.48,
        clearcoat: 0.9,
        clearcoatRoughness: 0.07,
        emissive: 0x1e1b4b,
        emissiveIntensity: 0.32,
        envMapIntensity: 1.0,
        transparent: true,
        opacity: 0.94,
    });

    const edgeCyanMat = new THREE.LineBasicMaterial({
        color: 0x67e8f9,
        transparent: true,
        opacity: 0.22,
    });

    const edgeIndigoMat = new THREE.LineBasicMaterial({
        color: 0x818cf8,
        transparent: true,
        opacity: 0.20,
    });

    const bladeCount = 7;
    const blades = [];
    const mid = (bladeCount - 1) / 2;

    for (let i = 0; i < bladeCount; i++) {
        const offset = i - mid; // -3 .. +3
        const bladeWrapper = new THREE.Group();

        const mat =
            i === 3
                ? indigoTintedGlassMat
                : i % 2 === 0
                  ? smokedGlassMat
                  : obsidianMetalMat;

        const mesh = new THREE.Mesh(bladeGeo, mat);
        bladeWrapper.add(mesh);

        // Whisper-thin hairline edge highlight
        const edge = new THREE.LineSegments(
            edgeGeo,
            i % 2 === 0 ? edgeCyanMat : edgeIndigoMat
        );
        bladeWrapper.add(edge);

        const baseZ = offset * 0.34;
        const baseX = offset * 0.14;
        const baseY = -Math.abs(offset) * 0.03;
        const baseRotY = offset * 0.105;
        const baseRotZ = -offset * 0.045;

        bladeWrapper.position.set(baseX, baseY, baseZ);
        bladeWrapper.rotation.set(0, baseRotY, baseRotZ);
        rootGroup.add(bladeWrapper);

        blades.push({
            group: bladeWrapper,
            index: i,
            offset,
            baseX,
            baseY,
            baseZ,
            baseRotY,
            baseRotZ,
            curFan: 0,
            curZ: 0,
        });
    }

    // Resize handling
    function resize() {
        const width = container.clientWidth || 500;
        const height = container.clientHeight || 480;
        const aspect = width / height;
        camera.aspect = aspect;
        camera.position.z = aspect < 1.12 ? 7.2 : 6.45;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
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
    let manualRotX = 0.14;
    let manualRotY = -0.34;
    let hoverBoost = 0;
    let clickWaveTime = -10;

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
        clickWaveTime = elapsed;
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
            dragVelY = dx * 0.0085;
            dragVelX = dy * 0.0085;
            manualRotY += dragVelY;
            manualRotX += dragVelX;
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

    function animate(now = performance.now()) {
        requestAnimationFrame(animate);
        if (!isVisible) {
            lastTime = now;
            return;
        }

        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        elapsed += dt;

        const baseIdleMult = prefersReducedMotion ? 0.45 : 1.0;
        hoverBoost = THREE.MathUtils.lerp(hoverBoost, pointer.hovered ? 1 : 0, 0.07);

        if (!isDragging) {
            manualRotY += dragVelY + Math.sin(elapsed * 0.35) * 0.0008 * baseIdleMult;
            manualRotX += dragVelX;
            dragVelX *= 0.93;
            dragVelY *= 0.93;
        }

        const scrollAngle = Math.min(window.scrollY / 800, 1) * 0.35;
        const targetRotX = -pointer.ny * 0.24 + manualRotX + scrollAngle;
        const targetRotY = pointer.nx * 0.38 + manualRotY;

        rootGroup.rotation.x = THREE.MathUtils.lerp(rootGroup.rotation.x, targetRotX, 0.08);
        rootGroup.rotation.y = THREE.MathUtils.lerp(rootGroup.rotation.y, targetRotY, 0.08);

        // Fan breathing + cursor spread + click domino wave
        const timeSinceClick = elapsed - clickWaveTime;
        const waveActive = timeSinceClick >= 0 && timeSinceClick < 2.2;

        for (let i = 0; i < blades.length; i++) {
            const b = blades[i];
            const breath = Math.sin(elapsed * 1.15 * baseIdleMult - i * 0.42);
            const fanSpread = (hoverBoost * 0.055 + pointer.nx * 0.025) * b.offset;

            let dominoOffset = 0;
            if (waveActive) {
                const wave = Math.sin(timeSinceClick * 7.0 - i * 0.75);
                const env = Math.exp(-timeSinceClick * 1.9);
                dominoOffset = wave * env * 0.11;
            }

            const targetFan = breath * 0.032 + fanSpread + dominoOffset;
            const targetZ = breath * 0.045 + b.offset * hoverBoost * 0.07 + dominoOffset * 0.35;

            b.curFan = THREE.MathUtils.lerp(b.curFan, targetFan, 0.09);
            b.curZ = THREE.MathUtils.lerp(b.curZ, targetZ, 0.09);

            b.group.rotation.y = b.baseRotY + b.curFan;
            b.group.rotation.z = b.baseRotZ - b.curFan * 0.3;
            b.group.position.z = b.baseZ + b.curZ;
            b.group.position.x = b.baseX + b.offset * hoverBoost * 0.045;
        }

        indigoLight.position.x = THREE.MathUtils.lerp(indigoLight.position.x, 1.5 + pointer.nx * 2.5, 0.08);
        indigoLight.position.y = THREE.MathUtils.lerp(indigoLight.position.y, 1.2 + pointer.ny * 2.2, 0.08);
        cyanLight.position.x = THREE.MathUtils.lerp(cyanLight.position.x, -1.5 - pointer.nx * 2.2, 0.08);
        cyanLight.position.y = THREE.MathUtils.lerp(cyanLight.position.y, -1.0 - pointer.ny * 1.8, 0.08);

        renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', initHeroBlades);
