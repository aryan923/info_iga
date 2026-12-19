import * as THREE from 'three';

function initObsidianGyroscope() {
    const container = document.getElementById('hero-gyro-container');
    const canvas = document.getElementById('hero-gyroscope');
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
    renderer.toneMappingExposure = 1.35;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
    camera.position.set(0, 0, 5.75);

    // Studio Lighting for dark obsidian & frosted glass against #000000
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa5b4fc, 1.5);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    const topRimLight = new THREE.DirectionalLight(0x22d3ee, 1.1);
    topRimLight.position.set(0, 6, -3);
    scene.add(topRimLight);

    // Cursor-reactive accent point lights
    const indigoCursorLight = new THREE.PointLight(0x6366f1, 18, 14, 1.6);
    indigoCursorLight.position.set(2.2, 1.4, 3.2);
    scene.add(indigoCursorLight);

    const cyanCursorLight = new THREE.PointLight(0x06b6d4, 14, 14, 1.6);
    cyanCursorLight.position.set(-2.2, -1.2, 3.0);
    scene.add(cyanCursorLight);

    // Root assembly
    const rootGroup = new THREE.Group();
    rootGroup.scale.setScalar(1.05);
    scene.add(rootGroup);

    // Materials
    const obsidianMat = new THREE.MeshPhysicalMaterial({
        color: 0x0b0c12,
        metalness: 0.88,
        roughness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        reflectivity: 0.95,
    });

    const frostedGlassMat = new THREE.MeshPhysicalMaterial({
        color: 0x151826,
        metalness: 0.35,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        reflectivity: 1.0,
        transparent: true,
        opacity: 0.88,
    });

    const innerCoreMat = new THREE.MeshPhysicalMaterial({
        color: 0x090b12,
        metalness: 0.75,
        roughness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        emissive: 0x1e1b4b,
        emissiveIntensity: 0.6,
    });

    const indigoGlowMat = new THREE.MeshBasicMaterial({
        color: 0x6366f1,
        transparent: true,
        opacity: 0.55,
    });

    const cyanGlowMat = new THREE.MeshBasicMaterial({
        color: 0x06b6d4,
        transparent: true,
        opacity: 0.65,
    });

    // Helper: create a precision ring assembly
    function createGyroRing(radius, tube, material, accentMat, tickCount = 4) {
        const group = new THREE.Group();

        const torus = new THREE.Mesh(
            new THREE.TorusGeometry(radius, tube, 40, 128),
            material
        );
        group.add(torus);

        // Subtle inner/edge hairline glow ring
        const hairline = new THREE.Mesh(
            new THREE.TorusGeometry(radius - tube * 0.95, 0.008, 12, 128),
            accentMat
        );
        group.add(hairline);

        // Machined micro-nodes along circumference
        const nodeGeo = new THREE.SphereGeometry(tube * 0.48, 16, 16);
        for (let i = 0; i < tickCount; i++) {
            const angle = (i / tickCount) * Math.PI * 2;
            const node = new THREE.Mesh(nodeGeo, i % 2 === 0 ? cyanGlowMat : indigoGlowMat);
            node.position.set(
                Math.cos(angle) * radius,
                Math.sin(angle) * radius,
                0
            );
            group.add(node);
        }

        return group;
    }

    // 1. Outer Ring
    const outerRing = createGyroRing(1.76, 0.068, obsidianMat, indigoGlowMat, 4);
    outerRing.rotation.set(0.45, 0.25, 0.1);
    rootGroup.add(outerRing);

    // 2. Middle Frosted Glass Ring
    const middleRing = createGyroRing(1.32, 0.056, frostedGlassMat, cyanGlowMat, 4);
    middleRing.rotation.set(-0.55, 0.75, 0.3);
    rootGroup.add(middleRing);

    // 3. Inner Ring
    const innerRing = createGyroRing(0.90, 0.045, obsidianMat, indigoGlowMat, 2);
    innerRing.rotation.set(0.85, -0.45, 0.6);
    rootGroup.add(innerRing);

    // 4. Faceted Obsidian Crystal Core + Wireframe Halo
    const coreGroup = new THREE.Group();
    const coreCrystal = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.42, 0),
        innerCoreMat
    );
    coreGroup.add(coreCrystal);

    const coreEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.435, 0)),
        new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.45 })
    );
    coreGroup.add(coreEdges);

    const energyCore = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 24, 24),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 })
    );
    coreGroup.add(energyCore);
    rootGroup.add(coreGroup);

    // 5. Orbital micro-particles in dark space
    const particleCount = 70;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = 1.9 + Math.random() * 0.85;
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
        particleGeo,
        new THREE.PointsMaterial({
            color: 0xa5b4fc,
            size: 0.025,
            transparent: true,
            opacity: 0.45,
        })
    );
    rootGroup.add(particles);

    // Resize handling
    function resize() {
        const width = container.clientWidth || 500;
        const height = container.clientHeight || 500;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
    }
    resize();

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    // Pointer state (tilt, light sweep, drag momentum, hover boost)
    const pointer = { nx: 0, ny: 0, hovered: false };
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragVelX = 0;
    let dragVelY = 0;
    let manualRotX = 0;
    let manualRotY = 0;
    let hoverBoost = 0;
    let pulseBoost = 0;

    container.addEventListener('pointerenter', () => {
        pointer.hovered = true;
    });

    container.addEventListener('pointerleave', () => {
        pointer.hovered = false;
        isDragging = false;
        pointer.nx = 0;
        pointer.ny = 0;
    });

    container.addEventListener('pointerdown', (e) => {
        isDragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
        pulseBoost = 1;
        container.classList.add('cursor-grabbing');
    });

    window.addEventListener('pointerup', () => {
        if (!isDragging) return;
        isDragging = false;
        container.classList.remove('cursor-grabbing');
    });

    window.addEventListener('pointermove', (e) => {
        const rect = container.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0 && e.clientX >= rect.left - 80 && e.clientX <= rect.right + 80 && e.clientY >= rect.top - 80 && e.clientY <= rect.bottom + 80) {
            const insideX = (e.clientX - rect.left) / rect.width;
            const insideY = (e.clientY - rect.top) / rect.height;
            pointer.nx = THREE.MathUtils.clamp(insideX * 2 - 1, -1.25, 1.25);
            pointer.ny = THREE.MathUtils.clamp(-(insideY * 2 - 1), -1.25, 1.25);
        } else {
            // Subtle global cursor tracking anywhere on the hero viewport
            pointer.nx = THREE.MathUtils.clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1) * 0.65;
            pointer.ny = THREE.MathUtils.clamp(-((e.clientY / window.innerHeight) * 2 - 1), -1, 1) * 0.65;
        }

        if (isDragging) {
            const dx = e.clientX - prevX;
            const dy = e.clientY - prevY;
            prevX = e.clientX;
            prevY = e.clientY;
            dragVelY = dx * 0.01;
            dragVelX = dy * 0.01;
            manualRotY += dragVelY;
            manualRotX += dragVelX;
        }
    }, { passive: true });

    // Pause animation when scrolled offscreen for battery/GPU efficiency
    let isVisible = true;
    const visibilityObserver = new IntersectionObserver(
        (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
    );
    visibilityObserver.observe(container);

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

        // Keep motion alive even if OS reduced-motion is enabled (calmer idle speed, full cursor/drag)
        const baseIdleMult = prefersReducedMotion ? 0.45 : 1.0;

        // Smooth hover & click energy decay
        hoverBoost = THREE.MathUtils.lerp(hoverBoost, pointer.hovered ? 1 : 0, 0.07);
        pulseBoost = THREE.MathUtils.lerp(pulseBoost, 0, 0.08);
        const speedMult = baseIdleMult * (1 + hoverBoost * 0.75 + pulseBoost * 1.5);

        // Continuous gyroscopic precession
        outerRing.rotation.x += dt * 0.22 * speedMult;
        outerRing.rotation.y += dt * 0.30 * speedMult;

        middleRing.rotation.y -= dt * 0.42 * speedMult;
        middleRing.rotation.z += dt * 0.24 * speedMult;

        innerRing.rotation.x -= dt * 0.52 * speedMult;
        innerRing.rotation.z -= dt * 0.34 * speedMult;

        coreGroup.rotation.y += dt * 0.68 * speedMult;
        coreGroup.rotation.x = Math.sin(elapsed * 0.85) * 0.28;

        particles.rotation.y += dt * 0.08 * baseIdleMult;

        // Gentle hover breath + Z-depth separation
        const breath = 1 + Math.sin(elapsed * 2.0) * 0.02 + pulseBoost * 0.06;
        coreGroup.scale.setScalar(breath);
        outerRing.position.z = THREE.MathUtils.lerp(outerRing.position.z, hoverBoost * -0.22, 0.08);
        innerRing.position.z = THREE.MathUtils.lerp(innerRing.position.z, hoverBoost * 0.26, 0.08);

        // Drag inertia
        if (!isDragging) {
            manualRotY += dragVelY;
            manualRotX += dragVelX;
            dragVelX *= 0.93;
            dragVelY *= 0.93;
        }

        // Scroll influence + responsive cursor parallax tilt
        const scrollAngle = Math.min(window.scrollY / 800, 1) * 0.55;
        const targetRotX = -pointer.ny * 0.42 + manualRotX + scrollAngle;
        const targetRotY = pointer.nx * 0.52 + manualRotY;

        rootGroup.rotation.x = THREE.MathUtils.lerp(rootGroup.rotation.x, targetRotX, 0.085);
        rootGroup.rotation.y = THREE.MathUtils.lerp(rootGroup.rotation.y, targetRotY, 0.085);

        // Cursor-swept studio lights
        indigoCursorLight.position.x = THREE.MathUtils.lerp(indigoCursorLight.position.x, 1.4 + pointer.nx * 2.8, 0.09);
        indigoCursorLight.position.y = THREE.MathUtils.lerp(indigoCursorLight.position.y, 1.0 + pointer.ny * 2.4, 0.09);
        cyanCursorLight.position.x = THREE.MathUtils.lerp(cyanCursorLight.position.x, -1.4 - pointer.nx * 2.4, 0.09);
        cyanCursorLight.position.y = THREE.MathUtils.lerp(cyanCursorLight.position.y, -1.0 - pointer.ny * 2.0, 0.09);

        // Subtle core glow pulse
        energyCore.scale.setScalar(1 + Math.sin(elapsed * 2.6) * 0.1 + hoverBoost * 0.16);

        renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', initObsidianGyroscope);
