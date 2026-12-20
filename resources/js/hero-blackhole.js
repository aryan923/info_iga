import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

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
uniform vec2 uCenter;
uniform float uTime;
uniform vec2 uTilt;
uniform vec2 uPointer;
uniform float uHover;
uniform float uPulse;
uniform float uScale;
uniform float uGlobalAlpha;

const float RS = 0.34;
const float R_HORIZON = 0.39;
const float R_DISK_IN = 0.64;
const float R_DISK_OUT = 2.42;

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
    float vertical = exp(-(pos.y * pos.y) / (thickness * thickness));
    if (vertical < 0.01) return vec4(0.0);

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

    vec3 tangentVel = normalize(vec3(-pos.z, 0.0, pos.x) + 1e-4);
    float doppler = dot(tangentVel, normalize(dir));
    float beam = pow(clamp(1.0 - doppler * 0.40, 0.45, 1.48), 1.35);

    float shock = 0.0;
    if (uPulse > 0.001) {
        float pulseRadius = mix(R_DISK_IN, R_DISK_OUT, 1.0 - uPulse);
        shock = exp(-pow((r - pulseRadius) * 4.5, 2.0)) * uPulse * 0.85;
    }

    float tNorm = clamp((r - R_DISK_IN) / (R_DISK_OUT - R_DISK_IN), 0.0, 1.0);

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
    if (uGlobalAlpha <= 0.002) {
        gl_FragColor = vec4(0.0);
        return;
    }

    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 centeredUv = vUv - uCenter;
    vec2 p = vec2(centeredUv.x * aspect, centeredUv.y) * 2.0 * uScale;

    // Early bailout in full-viewport mode saves ~75% fragment shader work outside disk halo
    float localRadius = length(p) / 1.15;
    float vignette = 1.0 - smoothstep(0.74, 1.08, localRadius);
    if (vignette <= 0.001) {
        gl_FragColor = vec4(0.0);
        return;
    }

    mat3 viewRot = rotY(uTilt.x) * rotX(uTilt.y) * rotZ(-0.18 + uPointer.x * 0.05);
    vec3 ro = viewRot * vec3(0.0, 0.0, -5.6);
    vec3 rd = normalize(viewRot * normalize(vec3(p * 0.43, 1.0)));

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

        float r5 = r * r * r * r * r + 0.0005;
        vec3 accel = -1.5 * RS * h2 * pos / r5;

        float stepLen = clamp(r * 0.072, 0.020, 0.22);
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

    float photonRing = exp(-pow((minR - (R_HORIZON + 0.13)) * 15.0, 2.0));
    float blueAura   = exp(-pow((minR - (R_HORIZON + 0.18)) * 7.5, 2.0));
    float grainMod   = 0.84 + 0.32 * hash31(dir * 68.0 + uTime * 0.35);
    vec3 photonCol   = mix(vec3(0.18, 0.46, 1.0), vec3(0.55, 0.86, 1.0), clamp(photonRing, 0.0, 1.0));
    accumColor += photonCol * (photonRing * 0.72 + blueAura * 0.28) * grainMod * (1.0 + uHover * 0.28 + uPulse * 0.45) * (1.0 - accumAlpha * 0.42);

    if (!hitHorizon) {
        vec3 stars = sampleStars(dir);
        accumColor += stars * (1.0 - accumAlpha) * smoothstep(R_HORIZON + 0.05, R_HORIZON + 0.35, minR);
    }

    vec3 finalRgb = acesFilm(accumColor * 1.15);
    float luma = dot(finalRgb, vec3(0.299, 0.587, 0.114));
    float finalAlpha = clamp(max(accumAlpha, smoothstep(0.015, 0.28, luma)) * vignette, 0.0, 1.0) * uGlobalAlpha;

    if (hitHorizon) {
        finalAlpha = max(finalAlpha, 0.95 * vignette * uGlobalAlpha);
    }

    gl_FragColor = vec4(finalRgb * vignette * uGlobalAlpha, finalAlpha);
}
`;

function initCosmicJourney() {
    const canvas = document.getElementById('cosmic-blackhole');
    const heroSection = document.getElementById('hero-section');
    const anchor = document.getElementById('hero-blackhole-anchor');
    const workSection = document.getElementById('work');
    const workPinStage = document.getElementById('work-pin-stage');
    const orbitalStage = document.getElementById('work-orbital-stage');
    const orbitCards = Array.from(document.querySelectorAll('[data-orbit-card]'));
    const orbitNavBtns = Array.from(document.querySelectorAll('[data-orbit-jump]'));
    const orbitCounter = document.getElementById('orbit-active-index');

    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktopViewport = () => window.innerWidth >= 768;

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

    const updatePixelRatio = () => {
        const cap = window.innerWidth > 1440 ? 1.15 : 1.25;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap));
    };
    updatePixelRatio();

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
        uResolution: { value: new THREE.Vector2(1440, 900) },
        uCenter: { value: new THREE.Vector2(0.72, 0.5) },
        uTime: { value: 0 },
        uTilt: { value: new THREE.Vector2(-0.34, 0.16) },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uHover: { value: 0 },
        uPulse: { value: 0 },
        uScale: { value: 1.9 },
        uGlobalAlpha: { value: 1.0 },
    };

    const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms,
        transparent: true,
        depthTest: false,
        depthWrite: false,
    });

    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));

    const capabilitiesSection = document.getElementById('capabilities');

    // Measure Hero anchor coordinates cleanly at scrollY = 0
    function computeRestHeroState() {
        const vw = window.innerWidth || 1440;
        const vh = window.innerHeight || 900;
        if (!anchor) {
            return { cx: 0.72, cy: 0.50, scale: 1.95 };
        }
        const rect = anchor.getBoundingClientRect();
        const restTop = rect.top + window.scrollY;
        const cx = (rect.left + rect.width * 0.5) / vw;
        const cy = 1.0 - (restTop + rect.height * 0.5) / vh;
        const fitDim = isDesktopViewport()
            ? Math.min(rect.width * 0.92, rect.height)
            : Math.min(rect.width * 0.88, rect.height * 0.92);
        const scale = 1.15 * (vh / Math.max(fitDim, 240));
        return { cx, cy, scale };
    }
    let restHeroState = computeRestHeroState();

    // Shared Scroll Choreography State
    const scrollState = {
        zoomProgress: 0,   // 0 = Hero, 1 = Expanded centered in #work
        orbitProgress: 0,  // 0..1 rotating across 4 projects
        exitProgress: 0,   // 0 = active, 1 = warped past camera into Capabilities
    };

    // --- Orbital Project Carousel Layout Engine (Desktop Only) ---
    let activeCardIndex = 0;

    function updateOrbitUI(activeIdx) {
        if (orbitCounter) {
            orbitCounter.textContent = `0${activeIdx + 1}`;
        }
        orbitNavBtns.forEach((btn, idx) => {
            const isActive = idx === activeIdx;
            btn.style.backgroundColor = isActive ? 'rgba(99, 102, 241, 0.22)' : 'transparent';
            btn.style.borderColor = isActive ? 'rgba(129, 140, 248, 0.65)' : 'rgba(255, 255, 255, 0.08)';
            btn.style.color = isActive ? '#ffffff' : '#94a3b8';
            btn.setAttribute('aria-current', isActive ? 'true' : 'false');
        });
    }

    function layoutOrbitalCards(progress) {
        if (!orbitCards.length || !orbitalStage) return;

        if (!isDesktopViewport() || prefersReducedMotion) {
            orbitCards.forEach((card) => {
                card.style.transform = '';
                card.style.opacity = '';
                card.style.zIndex = '';
                card.style.filter = '';
            });
            return;
        }

        const stageW = orbitalStage.clientWidth || 1100;
        const stageH = orbitalStage.clientHeight || 560;
        const rx = Math.min(stageW * 0.34, 420);
        const ry = Math.min(stageH * 0.14, 92);

        let bestFront = -2;
        let bestIdx = 0;

        orbitCards.forEach((card, i) => {
            // 4 cards placed 90deg apart; sweeping progress 0..1 brings index 0 -> 1 -> 2 -> 3 to front (theta = 0)
            const theta = (i * Math.PI * 0.5) - progress * (Math.PI * 1.5);
            const sinT = Math.sin(theta);
            const cosT = Math.cos(theta);

            // Match the black hole's subtle -0.18 Z-roll inclination
            const x = sinT * rx;
            const y = -cosT * ry + sinT * 22 + 12;
            const tFront = (cosT + 1) * 0.5; // 0 = back, 1 = front

            if (cosT > bestFront) {
                bestFront = cosT;
                bestIdx = i;
            }

            const scale = 0.58 + Math.pow(tFront, 1.45) * 0.46;
            const opacity = 0.24 + Math.pow(tFront, 1.65) * 0.76;
            const zIndex = Math.round(10 + tFront * 30);

            card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
            card.style.opacity = opacity.toFixed(3);
            card.style.zIndex = String(zIndex);

            const frame = card.querySelector('[data-orbit-frame]');
            if (frame) {
                const isFocused = tFront > 0.88;
                frame.classList.toggle('border-indigo-400/45', isFocused);
                frame.classList.toggle('border-white/[0.09]', !isFocused);
                frame.classList.toggle('shadow-[0_32px_90px_rgba(0,0,0,0.95),0_0_40px_rgba(56,189,248,0.16)]', isFocused);
            }
        });

        if (bestIdx !== activeCardIndex) {
            activeCardIndex = bestIdx;
            updateOrbitUI(bestIdx);
        }
    }

    // Build GSAP ScrollTrigger choreography
    let workPinTrigger = null;

    function setupScrollChoreography() {
        ScrollTrigger.getAll().forEach((t) => {
            if (t.vars?.id?.startsWith('cosmic-')) t.kill();
        });
        workPinTrigger = null;

        if (!heroSection || !workSection) return;

        // Phase 1: Hero -> Work expansion & centering
        gsap.to(scrollState, {
            zoomProgress: 1,
            ease: 'none',
            scrollTrigger: {
                id: 'cosmic-zoom',
                trigger: heroSection,
                start: 'top top',
                endTrigger: workSection,
                end: 'top top',
                scrub: 0.75,
            },
        });

        if (isDesktopViewport() && !prefersReducedMotion && workPinStage) {
            // Phase 2: Pinned Keplerian Orbital Carousel inside #work
            workPinTrigger = ScrollTrigger.create({
                id: 'cosmic-orbit-pin',
                trigger: workPinStage,
                start: 'top top',
                end: '+=2400',
                pin: true,
                scrub: 0.85,
                anticipatePin: 1,
                onUpdate: (self) => {
                    scrollState.orbitProgress = self.progress;
                    layoutOrbitalCards(self.progress);
                },
            });
        } else {
            layoutOrbitalCards(0);
        }

        ScrollTrigger.refresh();
    }

    // Click HUD pill or recessed side card to rotate smoothly to that project
    function scrollToOrbitIndex(idx) {
        if (!workPinTrigger) return;
        const targetProgress = idx / Math.max(orbitCards.length - 1, 1);
        const targetY = workPinTrigger.start + (workPinTrigger.end - workPinTrigger.start) * targetProgress;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
    }

    orbitNavBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.orbitJump || '0', 10);
            scrollToOrbitIndex(idx);
        });
    });

    orbitCards.forEach((card, idx) => {
        card.addEventListener('click', (e) => {
            if (isDesktopViewport() && !prefersReducedMotion && idx !== activeCardIndex) {
                e.preventDefault();
                scrollToOrbitIndex(idx);
            }
        });
    });

    let lastIsDesktop = isDesktopViewport();

    function resize() {
        const width = window.innerWidth || 1440;
        const height = window.innerHeight || 900;
        updatePixelRatio();
        renderer.setSize(width, height, false);
        const drawingSize = new THREE.Vector2();
        renderer.getDrawingBufferSize(drawingSize);
        uniforms.uResolution.value.copy(drawingSize);

        const nowDesktop = isDesktopViewport();
        if (nowDesktop !== lastIsDesktop) {
            lastIsDesktop = nowDesktop;
            scrollState.orbitProgress = 0;
            scrollState.exitProgress = 0;
            setupScrollChoreography();
        }

        layoutOrbitalCards(scrollState.orbitProgress);
        ScrollTrigger.refresh();
        restHeroState = computeRestHeroState();
    }

    setupScrollChoreography();
    resize();
    window.addEventListener('resize', resize);

    // Re-measure anchor after hero GSAP entrance settle (~900ms)
    setTimeout(() => {
        restHeroState = computeRestHeroState();
    }, 900);

    // Interactive cursor tilt, click pulse & drag-to-orbit on Hero anchor
    const pointer = { nx: 0, ny: 0, hovered: false };
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragVelX = 0;
    let dragVelY = 0;
    let manualYaw = -0.34;
    let manualPitch = 0.16;
    let hoverBoost = 0;
    let pulseIntensity = 0;

    if (anchor) {
        anchor.addEventListener('pointerenter', () => {
            pointer.hovered = true;
        });

        anchor.addEventListener('pointerleave', () => {
            pointer.hovered = false;
            isDragging = false;
            anchor.classList.remove('cursor-grabbing');
        });

        anchor.addEventListener('pointerdown', (e) => {
            isDragging = true;
            prevX = e.clientX;
            prevY = e.clientY;
            pulseIntensity = 1.0;
            anchor.classList.add('cursor-grabbing');
        });
    }

    window.addEventListener('pointerup', () => {
        if (!isDragging) return;
        isDragging = false;
        if (anchor) anchor.classList.remove('cursor-grabbing');
    });

    window.addEventListener('pointermove', (e) => {
        const vw = window.innerWidth || 1440;
        const vh = window.innerHeight || 900;
        pointer.nx = THREE.MathUtils.clamp((e.clientX / vw) * 2 - 1, -1, 1);
        pointer.ny = THREE.MathUtils.clamp(-((e.clientY / vh) * 2 - 1), -1, 1);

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

    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now = performance.now()) {
        requestAnimationFrame(animate);

        // Phase 3 deterministic exit fade driven by #capabilities entering viewport
        let ep = 0;
        if (capabilitiesSection) {
            const vh = window.innerHeight || 900;
            const capTop = capabilitiesSection.getBoundingClientRect().top;
            ep = THREE.MathUtils.clamp((vh * 0.96 - capTop) / (vh * 0.48), 0, 1);
        }
        scrollState.exitProgress = ep;

        // Skip GPU raymarching completely when scrolled past #work into lower sections
        const zp = scrollState.zoomProgress;
        const op = scrollState.orbitProgress;
        const alpha = 1.0 - THREE.MathUtils.smoothstep(ep, 0.0, 0.95);
        if (alpha <= 0.004) {
            if (uniforms.uGlobalAlpha.value > 0) {
                uniforms.uGlobalAlpha.value = 0;
                renderer.clear();
            }
            lastTime = now;
            return;
        }

        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;
        const speedScale = prefersReducedMotion ? 0.25 : 1.0;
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

        // Compute interpolated center, zoom scale, and inclination across Hero -> Work -> Exit
        const heroState = restHeroState;
        const zoomEase = THREE.MathUtils.smoothstep(zp, 0.0, 1.0);
        const exitEase = THREE.MathUtils.smoothstep(ep, 0.0, 1.0);

        const targetCenterX = THREE.MathUtils.lerp(heroState.cx, 0.5, zoomEase);
        const targetCenterY = THREE.MathUtils.lerp(heroState.cy, isDesktopViewport() ? 0.43 : 0.62, zoomEase);

        const workScale = isDesktopViewport() ? 0.86 - op * 0.06 : 1.15;
        const exitScale = workScale * (1.0 - exitEase * 0.45);
        const targetScale = THREE.MathUtils.lerp(heroState.scale, exitScale, zoomEase);

        const scrollOrbitYaw = op * 0.72;
        const scrollPitch = zoomEase * (isDesktopViewport() ? 0.22 : 0.12);

        const targetYaw = manualYaw + pointer.nx * 0.24 + Math.sin(elapsed * 0.28) * 0.05 + scrollOrbitYaw;
        const targetPitch = THREE.MathUtils.clamp(
            manualPitch - pointer.ny * 0.14 + Math.cos(elapsed * 0.34) * 0.025 + scrollPitch,
            -0.85,
            0.85
        );

        uniforms.uTime.value = elapsed;
        uniforms.uCenter.value.x = THREE.MathUtils.lerp(uniforms.uCenter.value.x, targetCenterX, 0.14);
        uniforms.uCenter.value.y = THREE.MathUtils.lerp(uniforms.uCenter.value.y, targetCenterY, 0.14);
        uniforms.uScale.value = THREE.MathUtils.lerp(uniforms.uScale.value, targetScale, 0.14);
        uniforms.uGlobalAlpha.value = alpha;
        uniforms.uTilt.value.x = THREE.MathUtils.lerp(uniforms.uTilt.value.x, targetYaw, 0.09);
        uniforms.uTilt.value.y = THREE.MathUtils.lerp(uniforms.uTilt.value.y, targetPitch, 0.09);
        uniforms.uPointer.value.x = THREE.MathUtils.lerp(uniforms.uPointer.value.x, pointer.nx, 0.08);
        uniforms.uPointer.value.y = THREE.MathUtils.lerp(uniforms.uPointer.value.y, pointer.ny, 0.08);
        uniforms.uHover.value = hoverBoost;
        uniforms.uPulse.value = pulseIntensity;

        renderer.render(scene, camera);
    }

    // Initialize immediately at hero rest state so frame 1 is perfectly positioned
    uniforms.uCenter.value.set(restHeroState.cx, restHeroState.cy);
    uniforms.uScale.value = restHeroState.scale;
    updateOrbitUI(0);

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', initCosmicJourney);
