import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function createMicroTexture(type) {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);

    if (type === 'brushed') {
        for (let y = 0; y < size; y++) {
            const v = 112 + Math.floor(Math.random() * 34);
            ctx.fillStyle = `rgb(${v},${v},${v})`;
            ctx.fillRect(0, y, size, 1);
        }
    } else if (type === 'knurled') {
        ctx.fillStyle = '#686868';
        ctx.fillRect(0, 0, size, size);
        ctx.fillStyle = '#a4a4a4';
        const step = 12;
        for (let y = 0; y < size; y += step) {
            for (let x = 0; x < size; x += step) {
                ctx.beginPath();
                ctx.arc(x + step / 2, y + step / 2, 2.2, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    } else if (type === 'grain') {
        const img = ctx.getImageData(0, 0, size, size);
        for (let i = 0; i < img.data.length; i += 4) {
            const n = 110 + Math.floor(Math.random() * 40);
            img.data[i] = n;
            img.data[i + 1] = n;
            img.data[i + 2] = n;
            img.data[i + 3] = 255;
        }
        ctx.putImageData(img, 0, 0);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 2);
    return texture;
}

function initHeroBlocks() {
    const container = document.getElementById('hero-blocks-container');
    const canvas = document.getElementById('hero-blocks');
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
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();

    // Studio environment reflections so dark obsidian & beveled edges gleam realistically
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.set(0, 0, 6.2);

    // Subtle studio directional & cursor point lights
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x94a3b8, 1.3);
    rimLight.position.set(-5, -4, -3);
    scene.add(rimLight);

    const indigoLight = new THREE.PointLight(0x6366f1, 10, 12, 1.6);
    indigoLight.position.set(1.6, 1.2, 2.6);
    scene.add(indigoLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 8, 12, 1.6);
    cyanLight.position.set(-1.6, -1.0, 2.4);
    scene.add(cyanLight);

    // Core inner glow leaking subtly between block gaps
    const coreLight = new THREE.PointLight(0x6366f1, 5.5, 4.5, 1.8);
    coreLight.position.set(0, 0, 0.1);
    scene.add(coreLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Micro-textures
    const brushedMap = createMicroTexture('brushed');
    const knurledMap = createMicroTexture('knurled');
    const grainMap = createMicroTexture('grain');

    // Contrasting dark obsidian, smoked glass, brushed metal, and matte carbon materials
    const materials = [
        // 0: Smoked Glossy Obsidian Glass
        new THREE.MeshPhysicalMaterial({
            color: 0x090a0f,
            metalness: 0.15,
            roughness: 0.07,
            clearcoat: 1.0,
            clearcoatRoughness: 0.04,
            reflectivity: 1.0,
            envMapIntensity: 1.45,
        }),
        // 1: Brushed Anodized Titanium
        new THREE.MeshPhysicalMaterial({
            color: 0x161820,
            metalness: 0.9,
            roughness: 0.28,
            bumpMap: brushedMap,
            bumpScale: 0.015,
            clearcoat: 0.4,
            envMapIntensity: 1.25,
        }),
        // 2: Knurled Precision Graphite
        new THREE.MeshPhysicalMaterial({
            color: 0x111217,
            metalness: 0.78,
            roughness: 0.34,
            bumpMap: knurledMap,
            bumpScale: 0.022,
            envMapIntensity: 1.15,
        }),
        // 3: Matte Carbon Slate
        new THREE.MeshPhysicalMaterial({
            color: 0x0d0e13,
            metalness: 0.35,
            roughness: 0.62,
            bumpMap: grainMap,
            bumpScale: 0.012,
            envMapIntensity: 0.85,
        }),
        // 4: Subtle Indigo-Tinted Smoked Glass Accent
        new THREE.MeshPhysicalMaterial({
            color: 0x13162b,
            metalness: 0.3,
            roughness: 0.09,
            clearcoat: 1.0,
            clearcoatRoughness: 0.05,
            emissive: 0x1e1b4b,
            emissiveIntensity: 0.35,
            envMapIntensity: 1.5,
        }),
    ];

    // 3x3x2 Modular Beveled Block Cluster
    const blockSize = 0.66;
    const blockDepth = 0.56;
    const gap = 0.75;
    const blockGeo = new RoundedBoxGeometry(blockSize, blockSize, blockDepth, 4, 0.075);

    const blocks = [];
    // Curated material index pattern so finishes alternate cleanly
    const pattern = [
        0, 2, 1,
        1, 4, 3,
        2, 0, 1,
        3, 1, 0,
        0, 2, 4,
        1, 3, 2,
    ];

    let idx = 0;
    for (let z = 0; z < 2; z++) {
        for (let y = -1; y <= 1; y++) {
            for (let x = -1; x <= 1; x++) {
                const mat = materials[pattern[idx % pattern.length]];
                const mesh = new THREE.Mesh(blockGeo, mat);

                const baseX = x * gap;
                const baseY = y * gap;
                const baseZ = (z - 0.5) * (blockDepth + 0.12);

                mesh.position.set(baseX, baseY, baseZ);
                rootGroup.add(mesh);

                blocks.push({
                    mesh,
                    baseX,
                    baseY,
                    baseZ,
                    gridX: x,
                    gridY: y,
                    gridZ: z,
                    phase: idx * 0.55,
                    currentOffsetZ: 0,
                    currentScale: 1,
                });
                idx++;
            }
        }
    }

    // Resize handling
    function resize() {
        const width = container.clientWidth || 500;
        const height = container.clientHeight || 460;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
    }
    resize();
    new ResizeObserver(resize).observe(container);

    // Pointer interaction state
    const pointer = { nx: 0, ny: 0, hovered: false };
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragVelX = 0;
    let dragVelY = 0;
    let manualRotX = 0.42;
    let manualRotY = -0.58;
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
            pointer.nx = THREE.MathUtils.clamp(insideX * 2 - 1, -1.25, 1.25);
            pointer.ny = THREE.MathUtils.clamp(-(insideY * 2 - 1), -1.25, 1.25);
        } else {
            pointer.nx = THREE.MathUtils.clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1) * 0.65;
            pointer.ny = THREE.MathUtils.clamp(-((e.clientY / window.innerHeight) * 2 - 1), -1, 1) * 0.65;
        }

        if (isDragging) {
            const dx = e.clientX - prevX;
            const dy = e.clientY - prevY;
            prevX = e.clientX;
            prevY = e.clientY;
            dragVelY = dx * 0.0095;
            dragVelX = dy * 0.0095;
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

        // Gentle continuous cluster rotation + drag inertia
        if (!isDragging) {
            manualRotY += dragVelY + dt * 0.16 * baseIdleMult;
            manualRotX += dragVelX;
            dragVelX *= 0.93;
            dragVelY *= 0.93;
        }

        const scrollAngle = Math.min(window.scrollY / 800, 1) * 0.45;
        const targetRotX = -pointer.ny * 0.32 + manualRotX + scrollAngle;
        const targetRotY = pointer.nx * 0.42 + manualRotY;

        rootGroup.rotation.x = THREE.MathUtils.lerp(rootGroup.rotation.x, targetRotX, 0.08);
        rootGroup.rotation.y = THREE.MathUtils.lerp(rootGroup.rotation.y, targetRotY, 0.08);
        rootGroup.rotation.z = THREE.MathUtils.lerp(rootGroup.rotation.z, Math.sin(elapsed * 0.45) * 0.06, 0.05);

        // Animate individual beveled blocks (calm wave + cursor ripple + click pulse)
        const timeSinceClick = elapsed - clickWaveTime;
        const waveActive = timeSinceClick >= 0 && timeSinceClick < 2.2;

        for (let i = 0; i < blocks.length; i++) {
            const b = blocks[i];
            const dirZ = b.gridZ === 1 ? 1 : -1;

            // Calm breathing Z motion
            const breathZ = Math.sin(elapsed * 1.35 * baseIdleMult + b.phase) * 0.075 * dirZ;

            // Cursor proximity push/pull
            const dx = b.gridX - pointer.nx * 1.2;
            const dy = b.gridY - pointer.ny * 1.2;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const proximity = Math.max(0, 1 - dist / 2.2) * hoverBoost;
            const cursorPush = proximity * 0.22 * dirZ;

            // Click wave ripple
            let clickOffset = 0;
            if (waveActive) {
                const radial = Math.sqrt(b.gridX * b.gridX + b.gridY * b.gridY);
                const wave = Math.sin((timeSinceClick * 6.0) - radial * 1.6);
                const envelope = Math.exp(-timeSinceClick * 1.8);
                clickOffset = wave * envelope * 0.24 * dirZ;
            }

            const targetZ = breathZ + cursorPush + clickOffset;
            b.currentOffsetZ = THREE.MathUtils.lerp(b.currentOffsetZ, targetZ, 0.1);
            b.mesh.position.z = b.baseZ + b.currentOffsetZ;

            const targetScale = 1 + proximity * 0.04;
            b.currentScale = THREE.MathUtils.lerp(b.currentScale, targetScale, 0.1);
            b.mesh.scale.setScalar(b.currentScale);
        }

        // Sweep studio accent lights across beveled surfaces
        indigoLight.position.x = THREE.MathUtils.lerp(indigoLight.position.x, 1.4 + pointer.nx * 2.4, 0.08);
        indigoLight.position.y = THREE.MathUtils.lerp(indigoLight.position.y, 1.0 + pointer.ny * 2.0, 0.08);
        cyanLight.position.x = THREE.MathUtils.lerp(cyanLight.position.x, -1.4 - pointer.nx * 2.2, 0.08);
        cyanLight.position.y = THREE.MathUtils.lerp(cyanLight.position.y, -1.0 - pointer.ny * 1.8, 0.08);

        renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', initHeroBlocks);
