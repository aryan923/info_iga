import * as THREE from 'three';

function createDarkStudioEnv() {
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x020308);

    // Tall vertical & diagonal studio strips for architectural glass prism reflections
    const strips = [
        { w: 0.45, h: 12, color: 0xe2e8f0, pos: [5.5, 2.5, 4.5] },
        { w: 0.35, h: 11, color: 0xcbd5e1, pos: [-5.5, -2.5, 4.2] },
        { w: 1.0, h: 10, color: 0x6366f1, pos: [-4.5, 3.0, 3.5] },
        { w: 0.65, h: 9, color: 0x22d3ee, pos: [4.2, -3.8, 3.8] },
        { w: 1.2, h: 8, color: 0x818cf8, pos: [0, 5.5, -5.0] },
    ];

    for (const s of strips) {
        const mesh = new THREE.Mesh(
            new THREE.PlaneGeometry(s.w, s.h),
            new THREE.MeshBasicMaterial({ color: s.color, side: THREE.DoubleSide })
        );
        mesh.position.set(s.pos[0], s.pos[1], s.pos[2]);
        mesh.lookAt(0, 0, 0);
        envScene.add(mesh);
    }

    return envScene;
}

/**
 * Create a chamfered polygonal prism slab (solid or collared ring) extruded cleanly.
 */
function createPrismGeometry(sides, outerRadius, innerRadius, height, bevel = 0.022) {
    const shape = new THREE.Shape();
    for (let i = 0; i < sides; i++) {
        const a = (i / sides) * Math.PI * 2 + Math.PI / sides;
        const x = Math.cos(a) * outerRadius;
        const y = Math.sin(a) * outerRadius;
        if (i === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
    }
    shape.closePath();

    if (innerRadius > 0) {
        const hole = new THREE.Path();
        for (let i = 0; i < sides; i++) {
            const a = -(i / sides) * Math.PI * 2 + Math.PI / sides;
            const x = Math.cos(a) * innerRadius;
            const y = Math.sin(a) * innerRadius;
            if (i === 0) hole.moveTo(x, y);
            else hole.lineTo(x, y);
        }
        hole.closePath();
        shape.holes.push(hole);
    }

    const geo = new THREE.ExtrudeGeometry(shape, {
        depth: height,
        bevelEnabled: true,
        bevelSegments: 2,
        steps: 1,
        bevelSize: bevel,
        bevelThickness: bevel,
    });
    // Orient along Y axis and center vertically
    geo.rotateX(Math.PI / 2);
    geo.center();
    return geo;
}

function initHeroTotem() {
    const container = document.getElementById('hero-totem-container');
    const canvas = document.getElementById('hero-totem');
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
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(createDarkStudioEnv(), 0.05).texture;

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 0, 6.4);

    const keyLight = new THREE.DirectionalLight(0xe2e8f0, 1.55);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa5b4fc, 1.45);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    const indigoLight = new THREE.PointLight(0x6366f1, 18, 16, 1.4);
    indigoLight.position.set(2.2, 1.8, 3.6);
    scene.add(indigoLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 14, 16, 1.4);
    cyanLight.position.set(-2.2, -1.6, 3.4);
    scene.add(cyanLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // --- Materials ---
    const smokedGlassMat = new THREE.MeshPhysicalMaterial({
        color: 0x090d18,
        metalness: 0.16,
        roughness: 0.08,
        transmission: 0.56,
        thickness: 0.55,
        ior: 1.52,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.15,
        transparent: true,
        opacity: 0.92,
    });

    const obsidianAnodizedMat = new THREE.MeshPhysicalMaterial({
        color: 0x08090e,
        metalness: 0.88,
        roughness: 0.24,
        clearcoat: 0.65,
        clearcoatRoughness: 0.10,
        envMapIntensity: 1.1,
    });

    const orbitMetalMat = new THREE.MeshPhysicalMaterial({
        color: 0x161925,
        metalness: 0.94,
        roughness: 0.16,
        clearcoat: 0.85,
        clearcoatRoughness: 0.06,
        envMapIntensity: 1.3,
    });

    const edgeIndigoMat = new THREE.LineBasicMaterial({
        color: 0x818cf8,
        transparent: true,
        opacity: 0.34,
    });

    const edgeCyanMat = new THREE.LineBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.28,
    });

    // --- 1. Central Vertical Spire & Luminous Filament Core ---
    const monolithGroup = new THREE.Group();
    rootGroup.add(monolithGroup);

    // Inner obsidian optical column
    const coreGeo = createPrismGeometry(8, 0.34, 0, 2.55, 0.018);
    const coreMesh = new THREE.Mesh(coreGeo, obsidianAnodizedMat);
    monolithGroup.add(coreMesh);

    const coreEdge = new THREE.LineSegments(new THREE.EdgesGeometry(coreGeo, 25), edgeIndigoMat);
    monolithGroup.add(coreEdge);

    // Top & bottom faceted crystal finials extending total spire height smoothly
    const finialGeo = new THREE.ConeGeometry(0.32, 0.42, 8);
    const topFinial = new THREE.Mesh(finialGeo, smokedGlassMat);
    topFinial.position.y = 1.50;
    monolithGroup.add(topFinial);

    const bottomFinial = new THREE.Mesh(finialGeo, smokedGlassMat);
    bottomFinial.rotation.x = Math.PI;
    bottomFinial.position.y = -1.50;
    monolithGroup.add(bottomFinial);

    // Vertical luminous filament accent along the core spine
    const filamentMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 2.85, 16),
        new THREE.MeshBasicMaterial({ color: 0x6366f1, transparent: true, opacity: 0.45 })
    );
    monolithGroup.add(filamentMesh);

    // --- 2. 5 Stepped Floating Smoked-Glass & Obsidian Collar Prisms ---
    const tierConfigs = [
        { y: -0.96, rOut: 0.72, rIn: 0.38, h: 0.22, rot: -0.35, tiltX: 0.05, glass: true },
        { y: -0.48, rOut: 0.88, rIn: 0.42, h: 0.20, rot: -0.15, tiltX: -0.04, glass: false },
        { y: 0.00, rOut: 0.98, rIn: 0.44, h: 0.26, rot: 0.05, tiltX: 0.04, glass: true },
        { y: 0.48, rOut: 0.84, rIn: 0.40, h: 0.20, rot: 0.28, tiltX: -0.05, glass: false },
        { y: 0.96, rOut: 0.66, rIn: 0.36, h: 0.22, rot: 0.52, tiltX: 0.05, glass: true },
    ];

    const tiers = [];
    for (let i = 0; i < tierConfigs.length; i++) {
        const cfg = tierConfigs[i];
        const tierGroup = new THREE.Group();
        tierGroup.position.y = cfg.y;
        tierGroup.rotation.y = cfg.rot;
        tierGroup.rotation.x = cfg.tiltX;

        const geo = createPrismGeometry(6, cfg.rOut, cfg.rIn, cfg.h, 0.02);
        const mesh = new THREE.Mesh(geo, cfg.glass ? smokedGlassMat : obsidianAnodizedMat);
        const edges = new THREE.LineSegments(
            new THREE.EdgesGeometry(geo, 24),
            cfg.glass ? edgeCyanMat : edgeIndigoMat
        );
        tierGroup.add(mesh);
        tierGroup.add(edges);
        monolithGroup.add(tierGroup);

        tiers.push({
            group: tierGroup,
            baseY: cfg.y,
            baseRot: cfg.rot,
            index: i,
        });
    }

    // --- 3. 2 Tilted Precision Metallic Orbital Halos ---
    const orbitGroupA = new THREE.Group();
    orbitGroupA.rotation.set(1.18, 0.32, 0.45);
    rootGroup.add(orbitGroupA);

    const orbitRingA = new THREE.Mesh(new THREE.TorusGeometry(1.36, 0.012, 16, 120), orbitMetalMat);
    orbitGroupA.add(orbitRingA);

    const nodeA = new THREE.Mesh(
        new THREE.SphereGeometry(0.042, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0x22d3ee })
    );
    nodeA.position.set(1.36, 0, 0);
    orbitGroupA.add(nodeA);

    const orbitGroupB = new THREE.Group();
    orbitGroupB.rotation.set(-1.12, -0.38, -0.52);
    rootGroup.add(orbitGroupB);

    const orbitRingB = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.010, 16, 120), orbitMetalMat);
    orbitGroupB.add(orbitRingB);

    const nodeB = new THREE.Mesh(
        new THREE.SphereGeometry(0.038, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0x818cf8 })
    );
    nodeB.position.set(-1.52, 0, 0);
    orbitGroupB.add(nodeB);

    // Aspect-aware resize handling
    function resize() {
        const width = container.clientWidth || 500;
        const height = container.clientHeight || 480;
        const aspect = width / height;
        camera.aspect = aspect;
        camera.position.z = aspect < 1.12 ? 7.25 : 6.35;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
    }
    resize();
    new ResizeObserver(resize).observe(container);

    // Pointer interaction + click pulse + drag inertia
    const pointer = { nx: 0, ny: 0, hovered: false };
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragVelX = 0;
    let dragVelY = 0;
    let manualRotX = 0.14;
    let manualRotY = -0.32;
    let hoverBoost = 0;
    let pulseTime = -10;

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
        pulseTime = elapsed;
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

        const motionScale = prefersReducedMotion ? 0.35 : 1.0;
        hoverBoost = THREE.MathUtils.lerp(hoverBoost, pointer.hovered ? 1 : 0, 0.07);

        if (!isDragging) {
            manualRotY += dragVelY + 0.0028 * motionScale;
            manualRotX += dragVelX;
            dragVelX *= 0.93;
            dragVelY *= 0.93;
        }

        const scrollAngle = Math.min(window.scrollY / 800, 1) * 0.32;
        const targetRotX = -pointer.ny * 0.24 + manualRotX + scrollAngle;
        const targetRotY = pointer.nx * 0.38 + manualRotY;

        rootGroup.rotation.x = THREE.MathUtils.lerp(rootGroup.rotation.x, targetRotX, 0.08);
        rootGroup.rotation.y = THREE.MathUtils.lerp(rootGroup.rotation.y, targetRotY, 0.08);
        rootGroup.position.y = Math.sin(elapsed * 1.05 * motionScale) * 0.075;

        // Harmonic prism rotation & click energy wave ascending the spire
        const sincePulse = elapsed - pulseTime;
        const waveActive = sincePulse >= 0 && sincePulse < 2.0;

        for (let i = 0; i < tiers.length; i++) {
            const t = tiers[i];
            const dir = i % 2 === 0 ? 1 : -1;
            const breath = Math.sin(elapsed * 0.9 * motionScale + i * 0.65);

            let pulseTwist = 0;
            let pulseLift = 0;
            if (waveActive) {
                const wave = Math.sin(sincePulse * 7.5 - i * 0.85);
                const env = Math.exp(-sincePulse * 1.9);
                pulseTwist = wave * env * 0.32;
                pulseLift = wave * env * 0.05;
            }

            t.group.rotation.y = t.baseRot + breath * 0.14 * dir + hoverBoost * pointer.nx * 0.18 * dir + pulseTwist;
            t.group.position.y = t.baseY + Math.sin(elapsed * 1.15 - i * 0.5) * 0.025 + pulseLift;
        }

        // Orbit precession around the totem
        orbitGroupA.rotation.z = 0.45 + elapsed * 0.32 * motionScale + hoverBoost * 0.3;
        orbitGroupB.rotation.z = -0.52 - elapsed * 0.26 * motionScale - hoverBoost * 0.25;

        // Cursor-tracked reflection sweeps along the vertical prism faces
        indigoLight.position.x = THREE.MathUtils.lerp(indigoLight.position.x, 2.0 + pointer.nx * 2.8, 0.08);
        indigoLight.position.y = THREE.MathUtils.lerp(indigoLight.position.y, 1.6 + pointer.ny * 2.5, 0.08);
        cyanLight.position.x = THREE.MathUtils.lerp(cyanLight.position.x, -2.0 - pointer.nx * 2.6, 0.08);
        cyanLight.position.y = THREE.MathUtils.lerp(cyanLight.position.y, -1.4 - pointer.ny * 2.2, 0.08);

        renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', initHeroTotem);
