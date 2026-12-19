import * as THREE from 'three';

function initHeroTesseract() {
    const container = document.getElementById('hero-tesseract-container');
    const canvas = document.getElementById('hero-tesseract');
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
    renderer.toneMappingExposure = 1.3;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
    camera.position.set(0, 0, 6.5);

    // Studio lighting on #000000
    const ambientLight = new THREE.AmbientLight(0xe0e7ff, 0.45);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x818cf8, 1.5);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    const indigoCursorLight = new THREE.PointLight(0x6366f1, 18, 14, 1.6);
    indigoCursorLight.position.set(2.0, 1.2, 3.0);
    scene.add(indigoCursorLight);

    const cyanCursorLight = new THREE.PointLight(0x06b6d4, 14, 14, 1.6);
    cyanCursorLight.position.set(-2.0, -1.2, 2.8);
    scene.add(cyanCursorLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Define 16 vertices of a 4D hypercube (tesseract) in {-1, +1}^4
    const baseVertices4D = [];
    for (let i = 0; i < 16; i++) {
        baseVertices4D.push([
            (i & 1) ? 1 : -1,
            (i & 2) ? 1 : -1,
            (i & 4) ? 1 : -1,
            (i & 8) ? 1 : -1,
        ]);
    }

    // 32 edges connecting pairs that differ by exactly 1 bit
    const edgePairs = [];
    for (let i = 0; i < 16; i++) {
        for (let bit = 0; bit < 4; bit++) {
            const j = i ^ (1 << bit);
            if (i < j) edgePairs.push([i, j]);
        }
    }

    // 24 square faces of the 4D hypercube (used for subtle dark-glass translucent planes)
    // Inner cube (w = -1, indices 0..7) and outer cube (w = +1, indices 8..15) faces = 12 key faces
    const cubeFaces = [
        // 6 faces of cube w = -1 (0..7)
        [0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4],
        [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5],
        // 6 faces of cube w = +1 (8..15)
        [8, 9, 11, 10], [12, 13, 15, 14], [8, 9, 13, 12],
        [10, 11, 15, 14], [8, 10, 14, 12], [9, 11, 15, 13],
    ];

    const projected3D = Array.from({ length: 16 }, () => new THREE.Vector3());
    const projectedW = new Float32Array(16);

    // Subtle dark-glass translucent faces (2 triangles per quad = 24 triangles)
    const facePositions = new Float32Array(cubeFaces.length * 6 * 3);
    const faceGeo = new THREE.BufferGeometry();
    faceGeo.setAttribute('position', new THREE.BufferAttribute(facePositions, 3));
    const faceMat = new THREE.MeshPhysicalMaterial({
        color: 0x121629,
        metalness: 0.2,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        transparent: true,
        opacity: 0.13,
        side: THREE.DoubleSide,
        depthWrite: false,
    });
    const faceMesh = new THREE.Mesh(faceGeo, faceMat);
    rootGroup.add(faceMesh);

    // Primary glowing wireframe edges with per-vertex color based on 4D W-depth
    const edgePositions = new Float32Array(edgePairs.length * 2 * 3);
    const edgeColors = new Float32Array(edgePairs.length * 2 * 3);
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.BufferAttribute(edgePositions, 3));
    edgeGeo.setAttribute('color', new THREE.BufferAttribute(edgeColors, 3));
    const edgeMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.92,
    });
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
    rootGroup.add(edgeLines);

    // Volumetric dark-obsidian cylinder struts along the 32 edges for tactile 3D light catch
    const strutGeo = new THREE.CylinderGeometry(0.016, 0.016, 1, 8, 1);
    const strutMat = new THREE.MeshPhysicalMaterial({
        color: 0x181c2e,
        metalness: 0.85,
        roughness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
    });
    const strutInstanced = new THREE.InstancedMesh(strutGeo, strutMat, edgePairs.length);
    rootGroup.add(strutInstanced);

    // 16 glowing vertex nodes
    const nodeGeo = new THREE.SphereGeometry(0.042, 16, 16);
    const nodeMat = new THREE.MeshPhysicalMaterial({
        color: 0x0f172a,
        metalness: 0.6,
        roughness: 0.12,
        emissive: 0x4f46e5,
        emissiveIntensity: 0.85,
    });
    const nodeInstanced = new THREE.InstancedMesh(nodeGeo, nodeMat, 16);
    rootGroup.add(nodeInstanced);

    // Subtle ambient particle halo
    const particleCount = 65;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = 1.95 + Math.random() * 0.85;
        pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        pPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particles = new THREE.Points(
        particleGeo,
        new THREE.PointsMaterial({
            color: 0xa5b4fc,
            size: 0.022,
            transparent: true,
            opacity: 0.42,
        })
    );
    rootGroup.add(particles);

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
    let manualRotX = 0.25;
    let manualRotY = -0.35;
    let hoverBoost = 0;
    let pulseBoost = 0;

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

    let isVisible = true;
    new IntersectionObserver(
        (entries) => {
            isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
    ).observe(container);

    // Reusable math helpers
    const dummy = new THREE.Object3D();
    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    const midVec = new THREE.Vector3();
    const quat = new THREE.Quaternion();
    const colorClose = new THREE.Color(0x67e8f9); // Cyan highlight
    const colorMid = new THREE.Color(0x818cf8);   // Indigo mid
    const colorFar = new THREE.Color(0x312e81);   // Deep indigo far
    const tempColor = new THREE.Color();

    let lastTime = performance.now();
    let angle4D = 0;

    function updateTesseractGeometry(axw, ayw, azw) {
        const cosXW = Math.cos(axw), sinXW = Math.sin(axw);
        const cosYW = Math.cos(ayw), sinYW = Math.sin(ayw);
        const cosZW = Math.cos(azw), sinZW = Math.sin(azw);

        const distance4D = 2.85;
        const scale3D = 1.18;

        for (let i = 0; i < 16; i++) {
            let [x, y, z, w] = baseVertices4D[i];

            // Rotate in XW plane
            let nx = x * cosXW - w * sinXW;
            let nw = x * sinXW + w * cosXW;
            x = nx; w = nw;

            // Rotate in YW plane
            let ny = y * cosYW - w * sinYW;
            nw = y * sinYW + w * cosYW;
            y = ny; w = nw;

            // Rotate in ZW plane
            let nz = z * cosZW - w * sinZW;
            nw = z * sinZW + w * cosZW;
            z = nz; w = nw;

            const factor = (distance4D / (distance4D - w)) * scale3D * 0.62;
            projected3D[i].set(x * factor, y * factor, z * factor);
            projectedW[i] = w;

            // Update vertex node sphere
            const nodeScale = THREE.MathUtils.clamp(0.75 + (w + 1.5) * 0.25, 0.65, 1.35);
            dummy.position.copy(projected3D[i]);
            dummy.rotation.set(0, 0, 0);
            dummy.scale.setScalar(nodeScale);
            dummy.updateMatrix();
            nodeInstanced.setMatrixAt(i, dummy.matrix);
        }
        nodeInstanced.instanceMatrix.needsUpdate = true;

        // Update 32 edges (wireframe + volumetric struts)
        const ePos = edgeGeo.attributes.position.array;
        const eCol = edgeGeo.attributes.color.array;

        for (let k = 0; k < edgePairs.length; k++) {
            const [a, b] = edgePairs[k];
            const pA = projected3D[a];
            const pB = projected3D[b];

            const baseIdx = k * 6;
            ePos[baseIdx] = pA.x;     ePos[baseIdx + 1] = pA.y; ePos[baseIdx + 2] = pA.z;
            ePos[baseIdx + 3] = pB.x; ePos[baseIdx + 4] = pB.y; ePos[baseIdx + 5] = pB.z;

            // Map 4D depth w ∈ [-1.7, 1.7] to color gradient
            const tA = THREE.MathUtils.clamp((projectedW[a] + 1.5) / 3.0, 0, 1);
            const tB = THREE.MathUtils.clamp((projectedW[b] + 1.5) / 3.0, 0, 1);

            tempColor.copy(colorFar).lerp(colorMid, tA).lerp(colorClose, Math.max(0, tA - 0.35) * 1.4);
            eCol[baseIdx] = tempColor.r; eCol[baseIdx + 1] = tempColor.g; eCol[baseIdx + 2] = tempColor.b;

            tempColor.copy(colorFar).lerp(colorMid, tB).lerp(colorClose, Math.max(0, tB - 0.35) * 1.4);
            eCol[baseIdx + 3] = tempColor.r; eCol[baseIdx + 4] = tempColor.g; eCol[baseIdx + 5] = tempColor.b;

            // Position cylindrical obsidian strut between pA and pB
            midVec.addVectors(pA, pB).multiplyScalar(0.5);
            dirVec.subVectors(pB, pA);
            const len = dirVec.length();
            if (len > 0.0001) {
                dirVec.divideScalar(len);
                quat.setFromUnitVectors(upVec, dirVec);
                dummy.position.copy(midVec);
                dummy.quaternion.copy(quat);
                dummy.scale.set(1, len, 1);
                dummy.updateMatrix();
                strutInstanced.setMatrixAt(k, dummy.matrix);
            }
        }
        edgeGeo.attributes.position.needsUpdate = true;
        edgeGeo.attributes.color.needsUpdate = true;
        strutInstanced.instanceMatrix.needsUpdate = true;

        // Update translucent dark-glass faces
        const fPos = faceGeo.attributes.position.array;
        let ptr = 0;
        for (let f = 0; f < cubeFaces.length; f++) {
            const [i0, i1, i2, i3] = cubeFaces[f];
            const v0 = projected3D[i0];
            const v1 = projected3D[i1];
            const v2 = projected3D[i2];
            const v3 = projected3D[i3];

            // Tri 1: v0, v1, v2
            fPos[ptr++] = v0.x; fPos[ptr++] = v0.y; fPos[ptr++] = v0.z;
            fPos[ptr++] = v1.x; fPos[ptr++] = v1.y; fPos[ptr++] = v1.z;
            fPos[ptr++] = v2.x; fPos[ptr++] = v2.y; fPos[ptr++] = v2.z;

            // Tri 2: v0, v2, v3
            fPos[ptr++] = v0.x; fPos[ptr++] = v0.y; fPos[ptr++] = v0.z;
            fPos[ptr++] = v2.x; fPos[ptr++] = v2.y; fPos[ptr++] = v2.z;
            fPos[ptr++] = v3.x; fPos[ptr++] = v3.y; fPos[ptr++] = v3.z;
        }
        faceGeo.attributes.position.needsUpdate = true;
        faceGeo.computeVertexNormals();
    }

    function animate(now = performance.now()) {
        requestAnimationFrame(animate);
        if (!isVisible) {
            lastTime = now;
            return;
        }

        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        const baseIdleMult = prefersReducedMotion ? 0.45 : 1.0;
        hoverBoost = THREE.MathUtils.lerp(hoverBoost, pointer.hovered ? 1 : 0, 0.07);
        pulseBoost = THREE.MathUtils.lerp(pulseBoost, 0, 0.08);

        const speedMult = baseIdleMult * (1 + hoverBoost * 0.65 + pulseBoost * 1.4);
        angle4D += dt * 0.55 * speedMult;

        // 4D rotation subtly influenced by cursor position
        const axw = angle4D + pointer.nx * 0.25;
        const ayw = angle4D * 0.72 + pointer.ny * 0.22;
        const azw = angle4D * 0.41;

        updateTesseractGeometry(axw, ayw, azw);

        // Gentle 3D rotation + drag momentum + cursor tilt
        if (!isDragging) {
            manualRotY += dragVelY + dt * 0.14 * baseIdleMult;
            manualRotX += dragVelX;
            dragVelX *= 0.93;
            dragVelY *= 0.93;
        }

        const scrollAngle = Math.min(window.scrollY / 800, 1) * 0.5;
        const targetRotX = -pointer.ny * 0.35 + manualRotX + scrollAngle;
        const targetRotY = pointer.nx * 0.45 + manualRotY;

        rootGroup.rotation.x = THREE.MathUtils.lerp(rootGroup.rotation.x, targetRotX, 0.085);
        rootGroup.rotation.y = THREE.MathUtils.lerp(rootGroup.rotation.y, targetRotY, 0.085);

        faceMat.opacity = THREE.MathUtils.lerp(faceMat.opacity, 0.13 + hoverBoost * 0.08, 0.08);
        particles.rotation.y += dt * 0.06 * baseIdleMult;

        indigoCursorLight.position.x = THREE.MathUtils.lerp(indigoCursorLight.position.x, 1.4 + pointer.nx * 2.6, 0.09);
        indigoCursorLight.position.y = THREE.MathUtils.lerp(indigoCursorLight.position.y, 1.0 + pointer.ny * 2.2, 0.09);
        cyanCursorLight.position.x = THREE.MathUtils.lerp(cyanCursorLight.position.x, -1.4 - pointer.nx * 2.2, 0.09);
        cyanCursorLight.position.y = THREE.MathUtils.lerp(cyanCursorLight.position.y, -1.0 - pointer.ny * 1.8, 0.09);

        renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', initHeroTesseract);
