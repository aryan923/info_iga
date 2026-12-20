import * as THREE from 'three';

function createDarkStudioEnv() {
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x020308);

    // Long sculpted softbox strips so crisp chrome & obsidian highlights glide smoothly along curved ribbon faces
    const strips = [
        { w: 0.55, h: 12, color: 0xe2e8f0, pos: [5.5, 4.0, 4.5] },
        { w: 0.35, h: 11, color: 0xcbd5e1, pos: [-5.2, -3.5, 4.2] },
        { w: 1.1, h: 10, color: 0x6366f1, pos: [-4.8, 3.2, 3.5] },
        { w: 0.65, h: 9, color: 0x22d3ee, pos: [3.8, -4.6, 3.8] },
        { w: 1.4, h: 8, color: 0x818cf8, pos: [0, 5.5, -5.0] },
        { w: 0.4, h: 10, color: 0xf1f5f9, pos: [0.5, 0.5, 6.5] },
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
 * Evaluate closed 3D saddle-loop spine point at angle u in [0, 2*PI).
 */
function spinePoint(u, target = new THREE.Vector3()) {
    const R = 1.24;
    const a = 0.22;
    const b = 0.42;
    const rad = R + a * Math.cos(2 * u);
    return target.set(
        rad * Math.cos(u),
        rad * Math.sin(u),
        b * Math.sin(2 * u)
    );
}

/**
 * Build a seamless closed twisted stadium-profile ribbon mesh plus edge rail curves.
 */
function buildTwistedRibbonGeometry(uSegments = 220, profileSegments = 24) {
    const halfWidth = 0.34;
    const halfThick = 0.036;
    const twistTurns = 1.0; // Full 360deg twist closes seamlessly with smooth vertex normals

    // Precompute closed stadium (rounded rectangle) cross-section profile
    const profile = [];
    for (let j = 0; j < profileSegments; j++) {
        const phi = (j / profileSegments) * Math.PI * 2;
        const c = Math.cos(phi);
        const s = Math.sin(phi);
        // Squircle-like smooth beveled band cross-section (flat broad faces + rounded rails)
        const px = Math.sign(c) * Math.pow(Math.abs(c), 0.32) * halfWidth;
        const py = Math.sign(s) * Math.pow(Math.abs(s), 0.65) * halfThick;
        profile.push({ x: px, y: py });
    }

    const positions = [];
    const uvs = [];
    const indices = [];

    const pPrev = new THREE.Vector3();
    const pNext = new THREE.Vector3();
    const pCurr = new THREE.Vector3();
    const tangent = new THREE.Vector3();
    const normal = new THREE.Vector3();
    const binormal = new THREE.Vector3();
    const up = new THREE.Vector3(0, 0, 1);

    const railPointsA = [];
    const railPointsB = [];

    const eps = 0.002;
    const ringStride = profileSegments + 1;

    for (let i = 0; i <= uSegments; i++) {
        const t = i / uSegments;
        const u = t * Math.PI * 2;

        spinePoint(u, pCurr);
        spinePoint(u - eps, pPrev);
        spinePoint(u + eps, pNext);

        tangent.subVectors(pNext, pPrev).normalize();
        // Since spine stays well outside Z-axis, cross(tangent, Z) is strictly non-zero and smooth everywhere
        normal.crossVectors(tangent, up).normalize();
        binormal.crossVectors(tangent, normal).normalize();

        const twist = twistTurns * u;
        const ct = Math.cos(twist);
        const st = Math.sin(twist);

        // Twisted frame vectors (uVec across width, vVec across thickness)
        const uVecX = normal.x * ct + binormal.x * st;
        const uVecY = normal.y * ct + binormal.y * st;
        const uVecZ = normal.z * ct + binormal.z * st;

        const vVecX = -normal.x * st + binormal.x * ct;
        const vVecY = -normal.y * st + binormal.y * ct;
        const vVecZ = -normal.z * st + binormal.z * ct;

        if (i < uSegments) {
            const railOffset = halfWidth + 0.005;
            railPointsA.push(new THREE.Vector3(
                pCurr.x + uVecX * railOffset,
                pCurr.y + uVecY * railOffset,
                pCurr.z + uVecZ * railOffset
            ));
            railPointsB.push(new THREE.Vector3(
                pCurr.x - uVecX * railOffset,
                pCurr.y - uVecY * railOffset,
                pCurr.z - uVecZ * railOffset
            ));
        }

        for (let j = 0; j <= profileSegments; j++) {
            const prof = profile[j % profileSegments];
            const vx = pCurr.x + uVecX * prof.x + vVecX * prof.y;
            const vy = pCurr.y + uVecY * prof.x + vVecY * prof.y;
            const vz = pCurr.z + uVecZ * prof.x + vVecZ * prof.y;
            positions.push(vx, vy, vz);
            uvs.push(t * 4, j / profileSegments);
        }
    }

    for (let i = 0; i < uSegments; i++) {
        const rowA = i * ringStride;
        const rowB = (i + 1) * ringStride;
        for (let j = 0; j < profileSegments; j++) {
            const a = rowA + j;
            const b = rowB + j;
            const c = rowB + j + 1;
            const d = rowA + j + 1;
            indices.push(a, b, d);
            indices.push(b, c, d);
        }
    }

    const ribbonGeo = new THREE.BufferGeometry();
    ribbonGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    ribbonGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    ribbonGeo.setIndex(indices);
    ribbonGeo.computeVertexNormals();

    // Closed edge rail curves for razor-sharp hairline metallic rim definition
    const railCurveA = new THREE.CatmullRomCurve3(railPointsA, true);
    const railCurveB = new THREE.CatmullRomCurve3(railPointsB, true);
    const railGeoA = new THREE.TubeGeometry(railCurveA, 220, 0.007, 8, true);
    const railGeoB = new THREE.TubeGeometry(railCurveB, 220, 0.007, 8, true);

    return { ribbonGeo, railGeoA, railGeoB };
}

function initHeroRibbon() {
    const container = document.getElementById('hero-ribbon-container');
    const canvas = document.getElementById('hero-ribbon');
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
    renderer.toneMappingExposure = 1.18;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(createDarkStudioEnv(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 0, 5.85);

    const keyLight = new THREE.DirectionalLight(0xe2e8f0, 1.5);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa5b4fc, 1.4);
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

    const { ribbonGeo, railGeoA, railGeoB } = buildTwistedRibbonGeometry(220, 24);

    // Dark brushed chrome-obsidian ribbon body
    const ribbonMat = new THREE.MeshPhysicalMaterial({
        color: 0x0b0e17,
        metalness: 0.92,
        roughness: 0.16,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        iridescence: 0.28,
        iridescenceIOR: 1.35,
        envMapIntensity: 1.25,
    });

    const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
    rootGroup.add(ribbonMesh);

    // Hairline metallic indigo & cyan rim accents running along the two edges of the ribbon
    const railIndigoMat = new THREE.MeshBasicMaterial({
        color: 0x818cf8,
        transparent: true,
        opacity: 0.55,
    });
    const railCyanMat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.45,
    });

    rootGroup.add(new THREE.Mesh(railGeoA, railIndigoMat));
    rootGroup.add(new THREE.Mesh(railGeoB, railCyanMat));

    // Aspect-aware resize handling
    function resize() {
        const width = container.clientWidth || 500;
        const height = container.clientHeight || 480;
        const aspect = width / height;
        camera.aspect = aspect;
        camera.position.z = aspect < 1.12 ? 6.65 : 5.85;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
    }
    resize();
    new ResizeObserver(resize).observe(container);

    // Pointer interaction + click impulse + drag momentum
    const pointer = { nx: 0, ny: 0, hovered: false };
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragVelX = 0;
    let dragVelY = 0;
    let manualRotX = 0.52;
    let manualRotY = -0.36;
    let hoverBoost = 0;
    let pulseImpulse = 0;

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
        pulseImpulse = 1.0;
        dragVelY += 0.018;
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
        pulseImpulse *= 0.94;

        if (!isDragging) {
            // Smooth continuous rotation so studio light strips glide smoothly across the curves
            manualRotY += dragVelY + 0.0038 * motionScale;
            manualRotX += dragVelX + Math.cos(elapsed * 0.5 * motionScale) * 0.0009 * motionScale;
            dragVelX *= 0.93;
            dragVelY *= 0.93;
        }

        const scrollAngle = Math.min(window.scrollY / 800, 1) * 0.38;
        const targetRotX = -pointer.ny * 0.32 + manualRotX + scrollAngle;
        const targetRotY = pointer.nx * 0.42 + manualRotY;
        const targetRotZ = Math.sin(elapsed * 0.42 * motionScale) * 0.14 + pointer.nx * 0.08;

        rootGroup.rotation.x = THREE.MathUtils.lerp(rootGroup.rotation.x, targetRotX, 0.08);
        rootGroup.rotation.y = THREE.MathUtils.lerp(rootGroup.rotation.y, targetRotY, 0.08);
        rootGroup.rotation.z = THREE.MathUtils.lerp(rootGroup.rotation.z, targetRotZ, 0.06);
        rootGroup.position.y = Math.sin(elapsed * 0.95 * motionScale) * 0.065;

        // Edge rail shimmer intensifies subtly on hover / click
        railIndigoMat.opacity = 0.48 + hoverBoost * 0.25 + pulseImpulse * 0.22;
        railCyanMat.opacity = 0.40 + hoverBoost * 0.25 + pulseImpulse * 0.22;

        // Cursor light sweep along the chrome-obsidian curve
        indigoLight.position.x = THREE.MathUtils.lerp(indigoLight.position.x, 2.0 + pointer.nx * 3.0, 0.08);
        indigoLight.position.y = THREE.MathUtils.lerp(indigoLight.position.y, 1.8 + pointer.ny * 2.6, 0.08);
        cyanLight.position.x = THREE.MathUtils.lerp(cyanLight.position.x, -2.0 - pointer.nx * 2.8, 0.08);
        cyanLight.position.y = THREE.MathUtils.lerp(cyanLight.position.y, -1.6 - pointer.ny * 2.3, 0.08);

        renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', initHeroRibbon);
