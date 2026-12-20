import * as THREE from 'three';

function createDarkStudioEnv() {
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x020308);

    // Thin architectural light strips for crisp brushed-titanium & optical-glass specular streaks
    const coolStrip = new THREE.Mesh(
        new THREE.PlaneGeometry(0.45, 10),
        new THREE.MeshBasicMaterial({ color: 0xe2e8f0, side: THREE.DoubleSide })
    );
    coolStrip.position.set(5, 3.5, 4);
    coolStrip.lookAt(0, 0, 0);
    envScene.add(coolStrip);

    const indigoStrip = new THREE.Mesh(
        new THREE.PlaneGeometry(0.95, 8.5),
        new THREE.MeshBasicMaterial({ color: 0x6366f1, side: THREE.DoubleSide })
    );
    indigoStrip.position.set(-5, 2.2, 3.2);
    indigoStrip.lookAt(0, 0, 0);
    envScene.add(indigoStrip);

    const cyanStrip = new THREE.Mesh(
        new THREE.PlaneGeometry(0.55, 7.5),
        new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide })
    );
    cyanStrip.position.set(0.4, -5.2, 3.8);
    cyanStrip.lookAt(0, 0, 0);
    envScene.add(cyanStrip);

    const rimStrip = new THREE.Mesh(
        new THREE.PlaneGeometry(1.1, 7),
        new THREE.MeshBasicMaterial({ color: 0x818cf8, side: THREE.DoubleSide })
    );
    rimStrip.position.set(0, 5, -5);
    rimStrip.lookAt(0, 0, 0);
    envScene.add(rimStrip);

    return envScene;
}

function createIrisBladeGeometry(pinRadius) {
    // Defined in lens-center coords at retracted state, then shifted so pin (pinRadius, 0) becomes local (0, 0)
    const shape = new THREE.Shape();
    const ox = pinRadius;

    shape.moveTo(1.29 - ox, -0.10);
    // Outer curved arc staying neatly inside outer retaining hood (R <= 1.38)
    shape.quadraticCurveTo(1.36 - ox, 0.42, 1.12 - ox, 0.90);
    shape.quadraticCurveTo(0.84 - ox, 1.18, 0.44 - ox, 1.24);
    // Bold curved shutter edge that forms a crisp spiral polygon as it closes
    shape.quadraticCurveTo(0.66 - ox, 0.72, 0.84 - ox, 0.22);
    shape.quadraticCurveTo(1.00 - ox, -0.05, 1.29 - ox, -0.10);

    const geo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.014,
        bevelEnabled: true,
        bevelSegments: 2,
        steps: 1,
        bevelSize: 0.004,
        bevelThickness: 0.004,
        curveSegments: 32,
    });
    geo.translate(0, 0, -0.007);
    return geo;
}

function initHeroAperture() {
    const container = document.getElementById('hero-aperture-container');
    const canvas = document.getElementById('hero-aperture');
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
    scene.environment = pmrem.fromScene(createDarkStudioEnv(), 0.06).texture;

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 0, 6.2);

    // Precision studio lighting that sweeps over machined metal chamfers & optical glass
    const keyLight = new THREE.DirectionalLight(0xe2e8f0, 1.65);
    keyLight.position.set(3.5, 4.2, 5.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa5b4fc, 1.4);
    rimLight.position.set(-4.5, -3.5, -4);
    scene.add(rimLight);

    const indigoSpot = new THREE.PointLight(0x6366f1, 18, 16, 1.4);
    indigoSpot.position.set(2.4, 2.0, 3.8);
    scene.add(indigoSpot);

    const cyanSpot = new THREE.PointLight(0x06b6d4, 14, 16, 1.4);
    cyanSpot.position.set(-2.4, -1.8, 3.6);
    scene.add(cyanSpot);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // --- Shared Hardware Materials ---
    const anodizedOuterMat = new THREE.MeshPhysicalMaterial({
        color: 0x090a0f,
        metalness: 0.88,
        roughness: 0.30,
        clearcoat: 0.45,
        clearcoatRoughness: 0.18,
        envMapIntensity: 1.05,
    });

    const machinedChamferMat = new THREE.MeshPhysicalMaterial({
        color: 0x161925,
        metalness: 0.94,
        roughness: 0.16,
        clearcoat: 0.8,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.25,
    });

    const shutterBladeMat = new THREE.MeshPhysicalMaterial({
        color: 0x131623,
        metalness: 0.84,
        roughness: 0.22,
        clearcoat: 0.6,
        clearcoatRoughness: 0.10,
        envMapIntensity: 1.3,
    });

    const obsidianLensMat = new THREE.MeshPhysicalMaterial({
        color: 0x040714,
        metalness: 0.08,
        roughness: 0.04,
        transmission: 0.62,
        thickness: 0.7,
        ior: 1.54,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        emissive: 0x1e1b4b,
        emissiveIntensity: 0.28,
        envMapIntensity: 1.15,
        transparent: true,
        opacity: 0.94,
    });

    // --- 1. Outer Machined Lens Housing / Barrel ---
    const barrelGroup = new THREE.Group();
    rootGroup.add(barrelGroup);

    // Main outer bezel ring (torus + stepped front retaining lip)
    const outerRing = new THREE.Mesh(new THREE.TorusGeometry(1.56, 0.11, 24, 96), anodizedOuterMat);
    outerRing.position.z = 0.02;
    barrelGroup.add(outerRing);

    // Stepped retaining hood covering blade pivot pins (r = 1.20 .. 1.48)
    const retainingShape = new THREE.Shape();
    retainingShape.absarc(0, 0, 1.54, 0, Math.PI * 2, false);
    const retainingHole = new THREE.Path();
    retainingHole.absarc(0, 0, 1.18, 0, Math.PI * 2, true);
    retainingShape.holes.push(retainingHole);

    const retainingGeo = new THREE.ExtrudeGeometry(retainingShape, {
        depth: 0.12,
        bevelEnabled: true,
        bevelSegments: 3,
        bevelSize: 0.02,
        bevelThickness: 0.02,
        curveSegments: 80,
    });
    retainingGeo.translate(0, 0, -0.02);
    const retainingRing = new THREE.Mesh(retainingGeo, anodizedOuterMat);
    barrelGroup.add(retainingRing);

    // Machined metallic chamfer rings for crisp specular accents
    const innerChamfer = new THREE.Mesh(new THREE.TorusGeometry(1.19, 0.016, 16, 96), machinedChamferMat);
    innerChamfer.position.z = 0.115;
    barrelGroup.add(innerChamfer);

    const outerChamfer = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.014, 16, 96), machinedChamferMat);
    outerChamfer.position.z = 0.115;
    barrelGroup.add(outerChamfer);

    // Subtle hairline cyan/indigo optical ring accent
    const accentGlowRing = new THREE.Mesh(
        new THREE.TorusGeometry(1.33, 0.005, 12, 96),
        new THREE.MeshBasicMaterial({ color: 0x6366f1, transparent: true, opacity: 0.48 })
    );
    accentGlowRing.position.z = 0.122;
    barrelGroup.add(accentGlowRing);

    // Recessed rear barrel cylinder giving real 3D optical depth when tilted
    const rearBarrel = new THREE.Mesh(
        new THREE.CylinderGeometry(1.58, 1.48, 0.72, 72, 1, true),
        anodizedOuterMat
    );
    rearBarrel.rotation.x = Math.PI / 2;
    rearBarrel.position.z = -0.36;
    barrelGroup.add(rearBarrel);

    // Precision f-stop tick marks around the rotating bezel dial
    const dialGroup = new THREE.Group();
    rootGroup.add(dialGroup);

    const tickCount = 48;
    const majorTickGeo = new THREE.BoxGeometry(0.014, 0.068, 0.012);
    const minorTickGeo = new THREE.BoxGeometry(0.009, 0.036, 0.01);
    const tickMat = new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        metalness: 0.85,
        roughness: 0.25,
    });
    const highlightTickMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });

    for (let i = 0; i < tickCount; i++) {
        const angle = (i / tickCount) * Math.PI * 2;
        const isMajor = i % 6 === 0;
        const isCardinal = i % 12 === 0;
        const tick = new THREE.Mesh(
            isMajor ? majorTickGeo : minorTickGeo,
            isCardinal ? highlightTickMat : tickMat
        );
        const radius = 1.40;
        tick.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0.124);
        tick.rotation.z = angle - Math.PI / 2;
        dialGroup.add(tick);
    }

    // --- 2. Glossy Dark-Obsidian Optical Glass Core (strictly behind iris plane) ---
    const coreGroup = new THREE.Group();
    coreGroup.position.z = -0.34;
    rootGroup.add(coreGroup);

    // Deep curved meniscus optical glass element (front apex at z = -0.34 + 0.22 = -0.12)
    const glassLensGeo = new THREE.SphereGeometry(1.16, 64, 48);
    glassLensGeo.scale(1, 1, 0.19);
    const glassLens = new THREE.Mesh(glassLensGeo, obsidianLensMat);
    coreGroup.add(glassLens);

    // Internal glowing optical core aperture ring visible behind the obsidian glass
    const innerOpticalRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.42, 0.011, 16, 72),
        new THREE.MeshBasicMaterial({ color: 0x818cf8 })
    );
    innerOpticalRing.position.z = -0.12;
    coreGroup.add(innerOpticalRing);

    const innerCyanRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.20, 0.008, 12, 64),
        new THREE.MeshBasicMaterial({ color: 0x22d3ee })
    );
    innerCyanRing.position.z = -0.16;
    coreGroup.add(innerCyanRing);

    // --- 3. 10-Blade Interleaved Mechanical Iris (strictly in front of optical core) ---
    const irisGroup = new THREE.Group();
    irisGroup.position.z = -0.02;
    rootGroup.add(irisGroup);

    const bladeCount = 10;
    const pinRadius = 1.32;
    const bladeGeo = createIrisBladeGeometry(pinRadius);
    const bladeEdgeGeo = new THREE.EdgesGeometry(bladeGeo, 30);
    const bladeEdgeMat = new THREE.LineBasicMaterial({
        color: 0xa5b4fc,
        transparent: true,
        opacity: 0.42,
    });

    const blades = [];
    for (let i = 0; i < bladeCount; i++) {
        const theta = (i / bladeCount) * Math.PI * 2;
        const pivotGroup = new THREE.Group();
        pivotGroup.position.set(Math.cos(theta) * pinRadius, Math.sin(theta) * pinRadius, 0);
        pivotGroup.rotation.z = theta;

        // Slight cyclic pitch around local X so blade tips interleave smoothly over neighbors without seam jumps
        const leafTiltGroup = new THREE.Group();
        leafTiltGroup.rotation.x = 0.026;

        const mesh = new THREE.Mesh(bladeGeo, shutterBladeMat);
        const edge = new THREE.LineSegments(bladeEdgeGeo, bladeEdgeMat);
        leafTiltGroup.add(mesh);
        leafTiltGroup.add(edge);
        pivotGroup.add(leafTiltGroup);
        irisGroup.add(pivotGroup);

        blades.push({
            pivotGroup,
            theta,
        });
    }

    // Aspect-aware resize handling
    function resize() {
        const width = container.clientWidth || 500;
        const height = container.clientHeight || 480;
        const aspect = width / height;
        camera.aspect = aspect;
        camera.position.z = aspect < 1.12 ? 6.85 : 6.0;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
    }
    resize();
    new ResizeObserver(resize).observe(container);

    // Pointer, hover, click shutter pulse & drag inertia
    const pointer = { nx: 0, ny: 0, hovered: false };
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragVelX = 0;
    let dragVelY = 0;
    let manualRotX = 0.16;
    let manualRotY = -0.26;
    let hoverBoost = 0;
    let shutterPulseTime = -10;
    let currentIrisOpen = 0.56;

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
        shutterPulseTime = elapsed;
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
            manualRotY += dragVelY + Math.sin(elapsed * 0.35) * 0.0007 * motionScale;
            manualRotX += dragVelX;
            dragVelX *= 0.93;
            dragVelY *= 0.93;
        }

        const scrollAngle = Math.min(window.scrollY / 800, 1) * 0.35;
        const targetRotX = -pointer.ny * 0.28 + manualRotX + scrollAngle;
        const targetRotY = pointer.nx * 0.38 + manualRotY;

        rootGroup.rotation.x = THREE.MathUtils.lerp(rootGroup.rotation.x, targetRotX, 0.08);
        rootGroup.rotation.y = THREE.MathUtils.lerp(rootGroup.rotation.y, targetRotY, 0.08);
        rootGroup.position.y = Math.sin(elapsed * 0.9 * motionScale) * 0.055;

        // Iris dilation: crisp visible overlap at idle + wider dilation on hover + tactile shutter snap on click
        const breath = (Math.sin(elapsed * 1.15 * motionScale) * 0.5 + 0.5); // 0..1
        const cursorProximity = 1 - Math.min(Math.hypot(pointer.nx, pointer.ny), 1.2) / 1.2;
        let targetOpen = 0.24 + breath * 0.24 + hoverBoost * (0.28 + cursorProximity * 0.14);

        const sincePulse = elapsed - shutterPulseTime;
        if (sincePulse >= 0 && sincePulse < 0.95) {
            const snap = Math.sin((sincePulse / 0.95) * Math.PI);
            targetOpen = THREE.MathUtils.lerp(targetOpen, 0.06, snap * 0.88);
        }

        currentIrisOpen = THREE.MathUtils.lerp(currentIrisOpen, THREE.MathUtils.clamp(targetOpen, 0.06, 0.94), 0.10);

        // Map open (0..1) -> pivotDelta: 0.88 rad (tight closed iris) .. 0.08 rad (wide open)
        const pivotDelta = THREE.MathUtils.lerp(0.88, 0.08, currentIrisOpen);
        for (let i = 0; i < blades.length; i++) {
            const b = blades[i];
            b.pivotGroup.rotation.z = b.theta + pivotDelta;
        }

        // Precision outer bezel dial follows aperture opening smoothly
        dialGroup.rotation.z = (1 - currentIrisOpen) * 0.42 + Math.sin(elapsed * 0.3) * 0.04;

        // Optical core reacts to aperture opening
        obsidianLensMat.emissiveIntensity = 0.18 + currentIrisOpen * 0.30;

        // Dynamic metallic rim sweep from cursor (kept slightly wider to avoid hot pinpoint dot)
        indigoSpot.position.x = THREE.MathUtils.lerp(indigoSpot.position.x, 2.2 + pointer.nx * 2.8, 0.08);
        indigoSpot.position.y = THREE.MathUtils.lerp(indigoSpot.position.y, 1.9 + pointer.ny * 2.5, 0.08);
        cyanSpot.position.x = THREE.MathUtils.lerp(cyanSpot.position.x, -2.2 - pointer.nx * 2.6, 0.08);
        cyanSpot.position.y = THREE.MathUtils.lerp(cyanSpot.position.y, -1.7 - pointer.ny * 2.2, 0.08);

        renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', initHeroAperture);
