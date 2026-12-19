import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const SIMPLEX_NOISE_GLSL = /* glsl */ `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);

    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);

    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;

    i = mod289(i);
    vec4 p = permute(permute(permute(
        i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));

    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;

    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);

    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);

    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);

    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));

    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);

    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;

    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

uniform float uTime;
uniform float uHover;
uniform float uPulse;
uniform float uPulseAge;
uniform vec3 uPointerDir;

vec3 displaceFerrofluid(vec3 pos) {
    vec3 dir = normalize(pos);

    // Dual-octave silky molten obsidian flow
    float n1 = snoise(dir * 0.95 + vec3(uTime * 0.25, uTime * 0.19, -uTime * 0.16));
    float n2 = snoise(dir * 1.85 - vec3(uTime * 0.31, -uTime * 0.22, uTime * 0.27));

    float baseWave = n1 * 0.14 + n2 * 0.035;

    // Cursor magnetic attraction swell
    float cursorAlign = max(0.0, dot(dir, normalize(uPointerDir)));
    float cursorSwell = pow(cursorAlign, 3.0) * (0.14 + uHover * 0.12);

    // Click fluid shockwave ripple
    float rippleAngle = acos(clamp(dot(dir, normalize(uPointerDir)), -1.0, 1.0));
    float rippleWave = sin(rippleAngle * 10.0 - uPulseAge * 9.0) * exp(-rippleAngle * 1.6) * uPulse * 0.11;

    float disp = baseWave * (1.0 + uHover * 0.22) + cursorSwell + rippleWave;
    return pos + dir * disp;
}
`;

function initHeroLiquid() {
    const container = document.getElementById('hero-liquid-container');
    const canvas = document.getElementById('hero-liquid');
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
    renderer.toneMappingExposure = 1.25;

    const scene = new THREE.Scene();

    // Studio environment reflections for silky dark liquid metal highlights
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
    camera.position.set(0, 0, 5.4);

    // Studio key & rim lighting
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xc7d2fe, 1.4);
    rimLight.position.set(-5, -3, -4);
    scene.add(rimLight);

    const indigoLight = new THREE.PointLight(0x6366f1, 14, 12, 1.6);
    indigoLight.position.set(1.8, 1.2, 2.8);
    scene.add(indigoLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 12, 12, 1.6);
    cyanLight.position.set(-1.8, -1.0, 2.6);
    scene.add(cyanLight);

    // Uniforms shared with GPU shader
    const uniforms = {
        uTime: { value: 0 },
        uHover: { value: 0 },
        uPulse: { value: 0 },
        uPulseAge: { value: 0 },
        uPointerDir: { value: new THREE.Vector3(0.3, 0.25, 1.0).normalize() },
    };

    // High-density uniform icosahedron (no pole pinching)
    const geometry = new THREE.IcosahedronGeometry(1.36, 48);

    const material = new THREE.MeshPhysicalMaterial({
        color: 0x040509,
        metalness: 0.92,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        iridescence: 0.24,
        iridescenceIOR: 1.38,
        iridescenceThicknessMinimum: 320,
        iridescenceThicknessMaximum: 520,
        envMapIntensity: 0.85,
    });

    material.onBeforeCompile = (shader) => {
        shader.uniforms.uTime = uniforms.uTime;
        shader.uniforms.uHover = uniforms.uHover;
        shader.uniforms.uPulse = uniforms.uPulse;
        shader.uniforms.uPulseAge = uniforms.uPulseAge;
        shader.uniforms.uPointerDir = uniforms.uPointerDir;

        shader.vertexShader = shader.vertexShader.replace(
            '#include <common>',
            `#include <common>\n${SIMPLEX_NOISE_GLSL}`
        );

        shader.vertexShader = shader.vertexShader.replace(
            '#include <beginnormal_vertex>',
            /* glsl */ `
            vec3 basePos = position;
            vec3 nDir = normalize(basePos);
            vec3 tangent = normalize(cross(abs(nDir.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0), nDir));
            vec3 bitangent = normalize(cross(nDir, tangent));
            float eps = 0.025;
            vec3 p0 = displaceFerrofluid(basePos);
            vec3 p1 = displaceFerrofluid(basePos + tangent * eps);
            vec3 p2 = displaceFerrofluid(basePos + bitangent * eps);
            vec3 objectNormal = normalize(cross(p1 - p0, p2 - p0));
            #ifdef USE_TANGENT
                vec3 objectTangent = vec3( tangent.xyz );
            #endif
            `
        );

        shader.vertexShader = shader.vertexShader.replace(
            '#include <begin_vertex>',
            /* glsl */ `
            vec3 transformed = p0;
            `
        );
    };

    const blobMesh = new THREE.Mesh(geometry, material);
    scene.add(blobMesh);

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
    let manualRotX = 0.12;
    let manualRotY = -0.25;
    let pulseAge = 10;
    let pulseStrength = 0;

    const targetPointerDir = new THREE.Vector3(0.2, 0.2, 1.0).normalize();
    const localPointerDir = new THREE.Vector3();
    const invQuat = new THREE.Quaternion();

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
            e.clientX >= rect.left - 100 &&
            e.clientX <= rect.right + 100 &&
            e.clientY >= rect.top - 100 &&
            e.clientY <= rect.bottom + 100
        ) {
            const insideX = (e.clientX - rect.left) / rect.width;
            const insideY = (e.clientY - rect.top) / rect.height;
            pointer.nx = THREE.MathUtils.clamp(insideX * 2 - 1, -1.25, 1.25);
            pointer.ny = THREE.MathUtils.clamp(-(insideY * 2 - 1), -1.25, 1.25);
        } else {
            pointer.nx = THREE.MathUtils.clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1) * 0.7;
            pointer.ny = THREE.MathUtils.clamp(-((e.clientY / window.innerHeight) * 2 - 1), -1, 1) * 0.7;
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

    function animate(now = performance.now()) {
        requestAnimationFrame(animate);
        if (!isVisible) {
            lastTime = now;
            return;
        }

        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        const baseIdleMult = prefersReducedMotion ? 0.45 : 1.0;

        uniforms.uTime.value += dt * (1.0 + uniforms.uHover.value * 0.35) * baseIdleMult;
        uniforms.uHover.value = THREE.MathUtils.lerp(uniforms.uHover.value, pointer.hovered ? 1.0 : 0.0, 0.06);

        // Click fluid shockwave decay
        pulseAge += dt;
        pulseStrength = THREE.MathUtils.lerp(pulseStrength, 0.0, 0.045);
        uniforms.uPulseAge.value = pulseAge;
        uniforms.uPulse.value = pulseStrength;

        // Smooth rotation + drag momentum + cursor tilt
        if (!isDragging) {
            manualRotY += dragVelY + dt * 0.14 * baseIdleMult;
            manualRotX += dragVelX;
            dragVelX *= 0.93;
            dragVelY *= 0.93;
        }

        const scrollAngle = Math.min(window.scrollY / 800, 1) * 0.45;
        const targetRotX = -pointer.ny * 0.25 + manualRotX + scrollAngle;
        const targetRotY = pointer.nx * 0.32 + manualRotY;

        blobMesh.rotation.x = THREE.MathUtils.lerp(blobMesh.rotation.x, targetRotX, 0.08);
        blobMesh.rotation.y = THREE.MathUtils.lerp(blobMesh.rotation.y, targetRotY, 0.08);

        // Convert world-space cursor direction into mesh local space for surface bulge
        targetPointerDir.set(pointer.nx * 0.9, pointer.ny * 0.9, 1.0).normalize();
        invQuat.copy(blobMesh.quaternion).invert();
        localPointerDir.copy(targetPointerDir).applyQuaternion(invQuat).normalize();
        uniforms.uPointerDir.value.lerp(localPointerDir, 0.12);

        // Sweep studio lights across the glossy liquid curves
        indigoLight.position.x = THREE.MathUtils.lerp(indigoLight.position.x, 1.4 + pointer.nx * 2.5, 0.08);
        indigoLight.position.y = THREE.MathUtils.lerp(indigoLight.position.y, 1.0 + pointer.ny * 2.2, 0.08);
        cyanLight.position.x = THREE.MathUtils.lerp(cyanLight.position.x, -1.4 - pointer.nx * 2.3, 0.08);
        cyanLight.position.y = THREE.MathUtils.lerp(cyanLight.position.y, -1.0 - pointer.ny * 2.0, 0.08);

        renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', initHeroLiquid);
