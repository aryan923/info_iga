import * as THREE from 'three';

const vertexShader = `
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const fragmentShader = `
precision highp float;

varying vec2 vUv;

uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uTilt;
uniform vec2 uPointer;
uniform float uHover;
uniform float uPulse;
uniform float uScale;

const float RS = 0.34;          // Schwarzschild radius (critical shadow impact b_crit ~ 0.88)
const float R_HORIZON = 0.39;   // Event horizon capture radius
const float R_DISK_IN = 0.64;   // Innermost stable circular orbit glow
const float R_DISK_OUT = 2.42;  // Outer accretion disk fade

float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
}

float hash31(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
}

float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);

    float n000 = hash31(i + vec3(0.0, 0.0, 0.0));
    float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
    float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
    float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
    float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
    float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
    float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
    float n111 = hash31(i + vec3(1.0, 1.0, 1.0));

    float nx00 = mix(n000, n100, f.x);
    float nx10 = mix(n010, n110, f.x);
    float nx01 = mix(n001, n101, f.x);
    float nx11 = mix(n011, n111, f.x);

    float nxy0 = mix(nx00, nx10, f.y);
    float nxy1 = mix(nx01, nx11, f.y);

    return mix(nxy0, nxy1, f.z);
}

float fbmDisk(vec3 p) {
    float v = 0.0;
    float a = 0.55;
    for (int i = 0; i < 4; i++) {
        v += a * noise3(p);
        p = p * 2.08 + vec3(1.7, 9.2, 4.3);
        a *= 0.5;
    }
    return v;
}

mat3 rotX(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat3(1.0, 0.0, 0.0, 0.0, c, -s, 0.0, s, c);
}

mat3 rotY(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat3(c, 0.0, s, 0.0, 1.0, 0.0, -s, 0.0, c);
}

mat3 rotZ(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat3(c, -s, 0.0, s, c, 0.0, 0.0, 0.0, 1.0);
}

vec3 acesFilm(vec3 x) {
    return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

vec4 sampleDisk(vec3 pos, vec3 dir, float time) {
    float r = length(pos.xz);
    if (r < R_DISK_IN || r > R_DISK_OUT) return vec4(0.0);

    float radialIn = smoothstep(R_DISK_IN, R_DISK_IN + 0.24, r);
    float radialOut = 1.0 - smoothstep(R_DISK_OUT - 0.85, R_DISK_OUT, r);
    float thickness = mix(0.035, 0.085, (r - R_DISK_IN) / (R_DISK_OUT - R_DISK_IN));
    float vertical = exp(- (pos.y * pos.y) / (thickness * thickness));
    if (vertical < 0.01) return vec4(0.0);

    // Differential Keplerian orbital swirl (inner plasma spins faster)
    float angle = atan(pos.z, pos.x);
    float omega = 1.35 / pow(max(r, 0.45), 1.05);
    float spinAngle = angle + time * omega + 1.8 / max(r, 0.45);

    vec3 sampleCoord = vec3(
        cos(spinAngle) * r * 1.45,
        pos.y * 4.0,
        sin(spinAngle) * r * 1.45
    );

    float filaments = fbmDisk(sampleCoord * 2.85);
    float fineGrain = noise3(vec3(cos(spinAngle * 2.0) * r * 13.0, pos.y * 20.0, sin(spinAngle * 2.0) * r * 13.0));
    float microSpecks = smoothstep(0.68, 0.95, noise3(vec3(r * 24.0, spinAngle * 10.0, pos.y * 26.0)));
    float lanes = 0.42 + 0.58 * pow(0.5 + 0.5 * sin(r * 22.0 - time * 1.15 + filaments * 4.2), 1.6);

    float density = radialIn * radialOut * vertical *
        (smoothstep(0.28, 0.88, filaments) * (0.45 + 0.72 * fineGrain) * lanes + microSpecks * 0.55);

    // Relativistic Doppler beaming kept textured (avoids flat white blowout on approaching edge)
    vec3 tangentVel = normalize(vec3(-pos.z, 0.0, pos.x) + 1e-4);
    float doppler = dot(tangentVel, normalize(dir));
    float beam = pow(clamp(1.0 - doppler * 0.40, 0.45, 1.48), 1.35);

    // Gravitational pulse ripple on click
    float shock = 0.0;
    if (uPulse > 0.001) {
        float pulseRadius = mix(R_DISK_IN, R_DISK_OUT, 1.0 - uPulse);
        shock = exp(-pow((r - pulseRadius) * 4.5, 2.0)) * uPulse * 0.85;
    }

    float tNorm = clamp((r - R_DISK_IN) / (R_DISK_OUT - R_DISK_IN), 0.0, 1.0);

    // Signature icy sapphire-blue horizon core -> electric indigo/cyan filaments -> deep violet-amber outer dust
    vec3 innerCore = vec3(0.46, 0.82, 1.00);
    vec3 midIndigo = vec3(0.25, 0.40, 0.98);
    vec3 midCyan   = vec3(0.08, 0.76, 0.96);
    vec3 outerDust = vec3(0.32, 0.36, 0.78);

    vec3 col = mix(innerCore, mix(midIndigo, midCyan, clamp(0.5 + doppler * 0.5, 0.0, 1.0)), smoothstep(0.0, 0.38, tNorm));
    col = mix(col, outerDust, smoothstep(0.48, 1.0, tNorm) * 0.72);
    col += vec3(0.58, 0.88, 1.0) * microSpecks * 0.65;
    col += vec3(0.42, 0.72, 1.0) * shock;

    float intensity = density * beam * (2.05 + uHover * 0.42) + shock * radialOut * vertical * 0.75;
    return vec4(col * intensity, clamp(density * 1.45, 0.0, 1.0));
}

vec3 sampleStars(vec3 dir) {
    vec3 p = dir * 56.0;
    vec3 cell = floor(p);
    vec3 f = fract(p) - 0.5;
    float rnd = hash31(cell);
    if (rnd < 0.968) return vec3(0.0);
    float d = length(f);
    float spark = smoothstep(0.22, 0.02, d);
    vec3 starTint = mix(vec3(0.65, 0.82, 1.0), vec3(0.95, 0.90, 0.82), fract(rnd * 37.0));
    return starTint * spark * (0.26 + 0.58 * fract(rnd * 19.0));
}

void main() {
    vec2 uv = vUv - 0.5;
    vec2 p = vec2(uv.x * (uResolution.x / max(uResolution.y, 1.0)), uv.y) * 2.0;
    p *= uScale;

    // Soft circular edge vignette so #000000 background merges seamlessly with zero box border
    float edgeDist = length(vec2(uv.x * (uResolution.x / max(uResolution.y, 1.0)), uv.y) * 2.0);
    float vignette = 1.0 - smoothstep(0.72, 1.02, edgeDist);
    if (vignette <= 0.001) {
        gl_FragColor = vec4(0.0);
        return;
    }

    // Camera setup & interactive tilt matrix
    mat3 viewRot = rotY(uTilt.x) * rotX(uTilt.y) * rotZ(-0.18 + uPointer.x * 0.06);
    vec3 ro = viewRot * vec3(0.0, 0.0, -5.6);
    vec3 rd = normalize(viewRot * normalize(vec3(p * 0.43, 1.0)));

    // Sub-step jitter eliminates faint concentric integration banding near photon sphere
    float jitter = hash21(gl_FragCoord.xy + fract(uTime) * 17.0) * 0.032;
    vec3 pos = ro + rd * jitter;
    vec3 dir = rd;
    vec3 h = cross(pos, dir);
    float h2 = dot(h, h);

    vec3 accumColor = vec3(0.0);
    float accumAlpha = 0.0;
    float minR = 100.0;
    bool hitHorizon = false;

    for (int i = 0; i < 88; i++) {
        float r = length(pos);
        minR = min(minR, r);

        if (r < R_HORIZON) {
            hitHorizon = true;
            break;
        }
        if (r > 7.5 && dot(pos, dir) > 0.0) {
            break;
        }

        // Exact Schwarzschild null-geodesic bending term
        float r5 = r * r * r * r * r + 0.0005;
        vec3 accel = -1.5 * RS * h2 * pos / r5;

        float stepLen = clamp(r * 0.072, 0.020, 0.22);
        // Finer integration when crossing the equatorial accretion plane for crisp granular strands
        if (abs(pos.y) < 0.20 && r < R_DISK_OUT) {
            stepLen = min(stepLen, 0.032);
        }

        vec4 disk = sampleDisk(pos, dir, uTime);
        if (disk.a > 0.001) {
            float transmit = 1.0 - accumAlpha;
            accumColor += disk.rgb * stepLen * 5.8 * transmit;
            accumAlpha += disk.a * stepLen * 2.4 * transmit;
            if (accumAlpha > 0.98) break;
        }

        dir = normalize(dir + accel * stepLen);
        pos += dir * stepLen;
    }

    // Crisp sapphire-blue relativistic photon ring + faint outer Einstein halo hugging the shadow
    float photonRing = exp(-pow((minR - (R_HORIZON + 0.13)) * 15.0, 2.0));
    float blueAura   = exp(-pow((minR - (R_HORIZON + 0.18)) * 7.5, 2.0));
    float grainMod   = 0.84 + 0.32 * hash31(dir * 68.0 + uTime * 0.35);
    vec3 photonCol   = mix(vec3(0.18, 0.46, 1.0), vec3(0.55, 0.86, 1.0), clamp(photonRing, 0.0, 1.0));
    accumColor += photonCol * (photonRing * 0.72 + blueAura * 0.28) * grainMod * (1.0 + uHover * 0.28 + uPulse * 0.45) * (1.0 - accumAlpha * 0.42);

    // Distant lensed starfield only outside the black hole shadow
    if (!hitHorizon) {
        vec3 stars = sampleStars(dir);
        accumColor += stars * (1.0 - accumAlpha) * smoothstep(R_HORIZON + 0.05, R_HORIZON + 0.35, minR);
    }

    vec3 finalRgb = acesFilm(accumColor * 1.15);
    float luma = dot(finalRgb, vec3(0.299, 0.587, 0.114));
    float finalAlpha = clamp(max(accumAlpha, smoothstep(0.015, 0.28, luma)) * vignette, 0.0, 1.0);

    // Keep deep #000000 shadow solid inside the photon ring when disk doesn't cover it
    if (hitHorizon) {
        finalAlpha = max(finalAlpha, 0.95 * vignette);
    }

    gl_FragColor = vec4(finalRgb * vignette, finalAlpha);
}
`;

function initHeroBlackhole() {
    const container = document.getElementById('hero-blackhole-container');
    const canvas = document.getElementById('hero-blackhole');
    if (!container || !canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({
            canvas,
            alpha: true,
            antialias: false,
            powerPreference: 'high-performance',
        });
    } catch (e) {
        return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
        uResolution: { value: new THREE.Vector2(500, 480) },
        uTime: { value: 0 },
        uTilt: { value: new THREE.Vector2(-0.34, 0.16) },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uHover: { value: 0 },
        uPulse: { value: 0 },
        uScale: { value: 1.12 },
    };

    const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms,
        transparent: true,
        depthTest: false,
        depthWrite: false,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    function resize() {
        const width = container.clientWidth || 500;
        const height = container.clientHeight || 480;
        const aspect = width / height;
        renderer.setSize(width, height, false);
        const drawingSize = new THREE.Vector2();
        renderer.getDrawingBufferSize(drawingSize);
        uniforms.uResolution.value.copy(drawingSize);
        // Ensure full accretion disk never clips horizontally on square/narrow containers
        uniforms.uScale.value = aspect < 1.08 ? 1.28 : 1.12;
    }
    resize();
    new ResizeObserver(resize).observe(container);

    // Interactive cursor tilt, click gravitational pulse & drag-to-orbit
    const pointer = { nx: 0, ny: 0, hovered: false };
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragVelX = 0;
    let dragVelY = 0;
    let manualYaw = -0.34;
    let manualPitch = 0.16; // Balanced inclination showing dramatic Gargantua arches
    let hoverBoost = 0;
    let pulseIntensity = 0;

    container.addEventListener('pointerenter', () => {
        pointer.hovered = true;
    });

    container.addEventListener('pointerleave', () => {
        pointer.hovered = false;
        isDragging = false;
        container.classList.remove('cursor-grabbing');
    });

    container.addEventListener('pointerdown', (e) => {
        isDragging = true;
        prevX = e.clientX;
        prevY = e.clientY;
        pulseIntensity = 1.0;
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
            pointer.nx = THREE.MathUtils.clamp(insideX * 2 - 1, -1.2, 1.2);
            pointer.ny = THREE.MathUtils.clamp(-(insideY * 2 - 1), -1.2, 1.2);
        } else {
            pointer.nx = THREE.MathUtils.clamp((e.clientX / window.innerWidth) * 2 - 1, -1, 1) * 0.6;
            pointer.ny = THREE.MathUtils.clamp(-((e.clientY / window.innerHeight) * 2 - 1), -1, 1) * 0.6;
        }

        if (isDragging) {
            const dx = e.clientX - prevX;
            const dy = e.clientY - prevY;
            prevX = e.clientX;
            prevY = e.clientY;
            dragVelX = dx * 0.0055;
            dragVelY = dy * 0.0045;
            manualYaw += dragVelX;
            manualPitch = THREE.MathUtils.clamp(manualPitch + dragVelY, -0.75, 0.75);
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
        const speedScale = prefersReducedMotion ? 0.28 : 1.0;
        elapsed += dt * speedScale;

        hoverBoost = THREE.MathUtils.lerp(hoverBoost, pointer.hovered ? 1 : 0, 0.07);
        pulseIntensity = Math.max(0, pulseIntensity - dt * 0.95);

        if (!isDragging) {
            manualYaw += dragVelX;
            manualPitch = THREE.MathUtils.clamp(
                THREE.MathUtils.lerp(manualPitch, 0.16, 0.012) + dragVelY,
                -0.75,
                0.75
            );
            dragVelX *= 0.92;
            dragVelY *= 0.92;
        }

        const scrollTilt = Math.min(window.scrollY / 800, 1) * 0.25;
        const targetYaw = manualYaw + pointer.nx * 0.28 + Math.sin(elapsed * 0.28) * 0.06;
        const targetPitch = THREE.MathUtils.clamp(
            manualPitch - pointer.ny * 0.16 + Math.cos(elapsed * 0.34) * 0.03 + scrollTilt,
            -0.8,
            0.8
        );

        uniforms.uTime.value = elapsed;
        uniforms.uTilt.value.x = THREE.MathUtils.lerp(uniforms.uTilt.value.x, targetYaw, 0.08);
        uniforms.uTilt.value.y = THREE.MathUtils.lerp(uniforms.uTilt.value.y, targetPitch, 0.08);
        uniforms.uPointer.value.x = THREE.MathUtils.lerp(uniforms.uPointer.value.x, pointer.nx, 0.08);
        uniforms.uPointer.value.y = THREE.MathUtils.lerp(uniforms.uPointer.value.y, pointer.ny, 0.08);
        uniforms.uHover.value = hoverBoost;
        uniforms.uPulse.value = pulseIntensity;

        renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', initHeroBlackhole);
