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
uniform float uStarBoost;
uniform float uZoomed;
uniform float uGlobalAlpha;

const float RS = 0.34;
const float R_HORIZON = 0.39;
const float R_DISK_IN = 0.64;
const float R_DISK_OUT = 2.45;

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
    float a = 0.54;
    for (int i = 0; i < 4; i++) {
        v += a * noise3(p);
        p = p * 2.06 + vec3(1.7, 9.2, 4.3);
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

    float radialIn = smoothstep(R_DISK_IN, R_DISK_IN + 0.26, r);
    float radialOut = 1.0 - smoothstep(R_DISK_OUT - 0.90, R_DISK_OUT, r);
    float thickness = mix(0.052, 0.095, (r - R_DISK_IN) / (R_DISK_OUT - R_DISK_IN));
    float vertical = exp(-(pos.y * pos.y) / (thickness * thickness));
    if (vertical < 0.01) return vec4(0.0);

    float angle = atan(pos.z, pos.x);
    float omega = 1.25 / pow(max(r, 0.45), 1.05);
    float spinAngle = angle + time * omega + 1.8 / max(r, 0.45);

    vec3 sampleCoord = vec3(
        cos(spinAngle) * r * 1.45,
        pos.y * 4.0,
        sin(spinAngle) * r * 1.45
    );

    float filaments = fbmDisk(sampleCoord * 2.65);
    float fineGrain = noise3(vec3(cos(spinAngle * 2.0) * r * 11.0, pos.y * 16.0, sin(spinAngle * 2.0) * r * 11.0));
    float microSpecks = smoothstep(0.72, 0.96, noise3(vec3(r * 22.0, spinAngle * 9.0, pos.y * 22.0)));
    float lanes = 0.48 + 0.52 * pow(0.5 + 0.5 * sin(r * 19.0 - time * 1.05 + filaments * 3.8), 1.5);

    float density = radialIn * radialOut * vertical *
        (smoothstep(0.28, 0.88, filaments) * (0.48 + 0.62 * fineGrain) * lanes + microSpecks * 0.42);

    vec3 tangentVel = normalize(vec3(-pos.z, 0.0, pos.x) + 1e-4);
    float doppler = dot(tangentVel, normalize(dir));
    float beam = pow(clamp(1.0 - doppler * 0.36, 0.48, 1.42), 1.3);

    float shock = 0.0;
    if (uPulse > 0.001) {
        float pulseRadius = mix(R_DISK_IN, R_DISK_OUT, 1.0 - uPulse);
        shock = exp(-pow((r - pulseRadius) * 4.5, 2.0)) * uPulse * 0.8;
    }

    float tNorm = clamp((r - R_DISK_IN) / (R_DISK_OUT - R_DISK_IN), 0.0, 1.0);

    vec3 innerCore = vec3(0.46, 0.82, 1.00);
    vec3 midIndigo = vec3(0.24, 0.42, 0.98);
    vec3 midCyan   = vec3(0.08, 0.74, 0.95);
    vec3 outerDust = vec3(0.24, 0.30, 0.70);

    vec3 col = mix(innerCore, mix(midIndigo, midCyan, clamp(0.5 + doppler * 0.5, 0.0, 1.0)), smoothstep(0.0, 0.38, tNorm));
    col = mix(col, outerDust, smoothstep(0.48, 1.0, tNorm) * 0.76);
    col += vec3(0.55, 0.86, 1.0) * microSpecks * 0.55;
    col += vec3(0.42, 0.72, 1.0) * shock;

    // Calm intensity slightly when zoomed full-stage so foreground cards read crisply
    float stageAtten = mix(1.0, 0.74, uZoomed);
    float intensity = density * beam * (1.95 + uHover * 0.38) * stageAtten + shock * radialOut * vertical * 0.75;
    return vec4(col * intensity, clamp(density * 1.35, 0.0, 1.0));
}

vec3 sampleCosmicField(vec3 dir, float boost) {
    vec3 p1 = dir * 54.0;
    vec3 cell1 = floor(p1);
    vec3 f1 = fract(p1) - 0.5;
    float rnd1 = hash31(cell1);
    vec3 col = vec3(0.0);

    if (rnd1 > 0.964) {
        float spark = smoothstep(0.20, 0.02, length(f1));
        vec3 starTint = mix(vec3(0.65, 0.82, 1.0), vec3(0.95, 0.90, 0.82), fract(rnd1 * 37.0));
        col += starTint * spark * (0.28 + 0.58 * fract(rnd1 * 19.0)) * boost;
    }

    // Finer deep-field cosmic dust stars revealed during empty-space flight
    if (boost > 1.05) {
        vec3 p2 = dir * 92.0;
        vec3 cell2 = floor(p2);
        vec3 f2 = fract(p2) - 0.5;
        float rnd2 = hash31(cell2 + 13.7);
        if (rnd2 > 0.972) {
            float spark2 = smoothstep(0.18, 0.02, length(f2));
            col += vec3(0.55, 0.76, 1.0) * spark2 * 0.38 * (boost - 1.0);
        }
    }

    return col;
}

void main() {
    if (uGlobalAlpha <= 0.002) {
        gl_FragColor = vec4(0.0);
        return;
    }

    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 centeredUv = vUv - uCenter;
    vec2 p = vec2(centeredUv.x * aspect, centeredUv.y) * 2.0 * uScale;

    // Wide soft vignette in cosmic zoom mode so distant stars fill empty space cleanly
    float localRadius = length(p) / mix(1.16, 1.85, uZoomed);
    float vignette = 1.0 - smoothstep(0.72, 1.06, localRadius);
    if (vignette <= 0.001) {
        gl_FragColor = vec4(0.0);
        return;
    }

    mat3 viewRot = rotY(uTilt.x) * rotX(uTilt.y) * rotZ(-0.14 * (1.0 - uZoomed * 0.65) + uPointer.x * 0.04);
    vec3 ro = viewRot * vec3(0.0, 0.0, -5.6);
    vec3 rd = normalize(viewRot * normalize(vec3(p * 0.43, 1.0)));

    float jitter = hash21(gl_FragCoord.xy + fract(uTime) * 11.0) * 0.036;
    vec3 pos = ro + rd * jitter;
    vec3 dir = rd;
    vec3 h = cross(pos, dir);
    float h2 = dot(h, h);

    vec3 accumColor = vec3(0.0);
    float accumAlpha = 0.0;
    float minR = 100.0;
    bool hitHorizon = false;

    for (int i = 0; i < 96; i++) {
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

        // Smooth continuous step length (no conditional cliff at y=0.20, eliminating horizontal contour ripples)
        float stepLen = clamp(r * 0.038, 0.022, 0.13);

        vec4 disk = sampleDisk(pos, dir, uTime);
        if (disk.a > 0.001) {
            float transmit = 1.0 - accumAlpha;
            accumColor += disk.rgb * stepLen * 4.4 * transmit;
            accumAlpha += disk.a * stepLen * 1.9 * transmit;
            if (accumAlpha > 0.98) break;
        }

        dir = normalize(dir + accel * stepLen);
        pos += dir * stepLen;
    }

    // Silky dual sapphire-blue photon ring without harsh pixel grain aliasing
    float photonRing = exp(-pow((minR - (R_HORIZON + 0.13)) * 16.0, 2.0));
    float blueAura   = exp(-pow((minR - (R_HORIZON + 0.19)) * 6.5, 2.0));
    vec3 photonCol   = mix(vec3(0.16, 0.44, 1.0), vec3(0.56, 0.88, 1.0), clamp(photonRing, 0.0, 1.0));
    float rimAtten   = mix(1.0, 0.82, uZoomed);
    accumColor += photonCol * (photonRing * 0.68 + blueAura * 0.26) * rimAtten * (1.0 + uHover * 0.25 + uPulse * 0.45) * (1.0 - accumAlpha * 0.45);

    if (!hitHorizon) {
        vec3 stars = sampleCosmicField(dir, uStarBoost);
        accumColor += stars * (1.0 - accumAlpha) * smoothstep(R_HORIZON + 0.05, R_HORIZON + 0.35, minR);
    }

    vec3 finalRgb = acesFilm(accumColor * 1.12);
    float luma = dot(finalRgb, vec3(0.299, 0.587, 0.114));
    float finalAlpha = clamp(max(accumAlpha, smoothstep(0.012, 0.26, luma)) * vignette, 0.0, 1.0) * uGlobalAlpha;

    if (hitHorizon) {
        finalAlpha = max(finalAlpha, 0.96 * vignette * uGlobalAlpha);
    }

    gl_FragColor = vec4(finalRgb * vignette * uGlobalAlpha, finalAlpha);
}
`;

function initCosmicJourney() {
    const canvas = document.getElementById('cosmic-blackhole');
    const journeySection = document.getElementById('cosmic-journey');
    const heroCopyWrap = document.getElementById('hero-copy-wrap');
    const heroStackWrap = document.getElementById('hero-stack-wrap');
    const anchor = document.getElementById('hero-blackhole-anchor');
    const workLayer = document.getElementById('work');
    const workHeader = document.getElementById('work-header');
    const workFooterHint = document.getElementById('work-footer-hint');
    const orbitalStage = document.getElementById('work-orbital-stage');
    const capabilitiesSection = document.getElementById('capabilities');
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
        const cap = window.innerWidth > 1440 ? 1.25 : 1.4;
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
        uScale: { value: 1.95 },
        uStarBoost: { value: 1.0 },
        uZoomed: { value: 0.0 },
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

    // Unified single-scene timeline state driven directly by ScrollTrigger (no competing lerp lag)
    const sceneState = {
        zoomProgress: 0,    // 0 -> 1 during empty cosmic space transition
        orbitProgress: 0,   // 0 -> 1 rotating 4 projects in settled stage
        sceneFadeOut: 0,    // 0 -> 1 clean exit fade at end of #cosmic-journey
    };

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
                card.style.pointerEvents = '';
            });
            return;
        }

        const stageW = orbitalStage.clientWidth || 1100;
        const rx = Math.min(stageW * 0.33, 395);

        let bestFront = -2;
        let bestIdx = 0;

        orbitCards.forEach((card, i) => {
            const theta = (i * Math.PI * 0.5) - progress * (Math.PI * 1.5);
            const sinT = Math.sin(theta);
            const cosT = Math.cos(theta);

            if (cosT > bestFront) {
                bestFront = cosT;
                bestIdx = i;
            }

            // Smoothly vanish behind the event horizon (cosT <= -0.50) so NO back card peeks under front card!
            const sideVis = THREE.MathUtils.smoothstep(cosT, -0.50, 0.02);
            const frontVis = THREE.MathUtils.smoothstep(cosT, 0.02, 0.94);

            const x = sinT * rx;
            // Lower-arc focus: front spotlight sits at y = +74px so the sapphire-blue upper arch shines cleanly above
            const y = 74 - (1.0 - cosT) * 44;
            const scale = 0.52 + sideVis * 0.18 + frontVis * 0.28;
            const opacity = sideVis * (0.52 + 0.48 * frontVis);
            const zIndex = Math.round(10 + ((cosT + 1) * 0.5) * 30);

            card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
            card.style.opacity = opacity.toFixed(3);
            card.style.zIndex = String(zIndex);
            card.style.pointerEvents = opacity > 0.15 ? 'auto' : 'none';

            const frame = card.querySelector('[data-orbit-frame]');
            if (frame) {
                const isFocused = frontVis > 0.82;
                frame.classList.toggle('border-indigo-400/50', isFocused);
                frame.classList.toggle('border-white/[0.09]', !isFocused);
                frame.classList.toggle('shadow-[0_32px_90px_rgba(0,0,0,0.95),0_0_38px_rgba(56,189,248,0.16)]', isFocused);
            }
        });

        if (bestIdx !== activeCardIndex) {
            activeCardIndex = bestIdx;
            updateOrbitUI(bestIdx);
        }
    }

    let journeyTrigger = null;

    function setupUnifiedJourney() {
        ScrollTrigger.getAll().forEach((t) => {
            if (t.vars?.id?.startsWith('cosmic-')) t.kill();
        });
        journeyTrigger = null;

        // Clear any inline opacity/transforms when switching modes
        [heroCopyWrap, heroStackWrap, workLayer, workHeader, workFooterHint].forEach((el) => {
            if (el) {
                el.style.opacity = '';
                el.style.transform = '';
                el.style.pointerEvents = '';
            }
        });

        if (!journeySection || !workLayer) return;

        if (isDesktopViewport() && !prefersReducedMotion) {
            // Single pinned continuous scene: Hero -> Empty Space Expansion -> Settled Work Orbit -> Exit
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'cosmic-journey-pin',
                    trigger: journeySection,
                    start: 'top top',
                    end: '+=3400',
                    pin: true,
                    scrub: 0.55,
                    anticipatePin: 1,
                    onUpdate: (self) => {
                        if (workLayer) {
                            workLayer.style.pointerEvents = self.progress > 0.28 && self.progress < 0.96 ? 'auto' : 'none';
                        }
                        if (heroCopyWrap) {
                            heroCopyWrap.style.pointerEvents = self.progress < 0.14 ? 'auto' : 'none';
                        }
                        if (heroStackWrap) {
                            heroStackWrap.style.pointerEvents = self.progress < 0.14 ? 'auto' : 'none';
                        }
                        if (anchor) {
                            anchor.style.pointerEvents = self.progress < 0.18 ? 'auto' : 'none';
                        }
                    },
                },
            });

            journeyTrigger = tl.scrollTrigger;

            // Beat 1 (0.00 -> 0.15): Hero copy & stack strip clear cleanly BEFORE black hole expands
            if (heroCopyWrap) {
                tl.to(heroCopyWrap, { opacity: 0, y: -44, ease: 'power2.inOut', duration: 0.15 }, 0.0);
            }
            if (heroStackWrap) {
                tl.to(heroStackWrap, { opacity: 0, y: -24, ease: 'power2.inOut', duration: 0.12 }, 0.0);
            }

            // Beat 2 (0.08 -> 0.30): Empty cosmic space glide & radial zoom to screen center
            tl.to(sceneState, { zoomProgress: 1, ease: 'power2.inOut', duration: 0.22 }, 0.08);

            // Beat 3 (0.28 -> 0.37): Featured Work fades smoothly in AFTER space transition settles
            if (workLayer) {
                tl.fromTo(
                    workLayer,
                    { opacity: 0, y: 20 },
                    { opacity: 1, y: 0, ease: 'power2.out', duration: 0.09 },
                    0.28
                );
            }

            // Beat 4 (0.37 -> 0.91): Smooth Keplerian orbit across 4 featured projects
            tl.to(
                sceneState,
                {
                    orbitProgress: 1,
                    ease: 'none',
                    duration: 0.54,
                    onUpdate: () => layoutOrbitalCards(sceneState.orbitProgress),
                },
                0.37
            );

            // Beat 5 (0.91 -> 1.00): Gentle fade out into #000000 before unpinning to #capabilities
            if (workLayer) {
                tl.to(workLayer, { opacity: 0, y: -16, ease: 'power2.in', duration: 0.08 }, 0.92);
            }
            tl.to(sceneState, { sceneFadeOut: 1, ease: 'power2.in', duration: 0.09 }, 0.91);

            layoutOrbitalCards(0);
        } else {
            // Mobile / Reduced Motion: clean stacked vertical flow with gentle fade before #capabilities
            if (workLayer) workLayer.style.opacity = '1';
            layoutOrbitalCards(0);
        }

        ScrollTrigger.refresh();
    }

    // Scroll cleanly to any project slot inside the pinned timeline (or smooth scroll to #work on click)
    function scrollToOrbitIndex(idx) {
        if (!journeyTrigger) return;
        const progressStart = 0.37;
        const progressEnd = 0.91;
        const targetProgress = progressStart + (idx / Math.max(orbitCards.length - 1, 1)) * (progressEnd - progressStart);
        const targetY = journeyTrigger.start + (journeyTrigger.end - journeyTrigger.start) * targetProgress;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
    }

    // Handle clicking Hero "Explore Work" link so it glides smoothly straight to Project 1 settled view
    document.querySelectorAll('a[href="#work"]').forEach((link) => {
        link.addEventListener('click', (e) => {
            if (journeyTrigger && isDesktopViewport() && !prefersReducedMotion) {
                e.preventDefault();
                scrollToOrbitIndex(0);
            }
        });
    });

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
            sceneState.zoomProgress = 0;
            sceneState.orbitProgress = 0;
            sceneState.sceneFadeOut = 0;
            setupUnifiedJourney();
        }

        layoutOrbitalCards(sceneState.orbitProgress);
        ScrollTrigger.refresh();
        restHeroState = computeRestHeroState();
    }

    setupUnifiedJourney();
    resize();
    window.addEventListener('resize', resize);

    setTimeout(() => {
        restHeroState = computeRestHeroState();
    }, 900);

    // Interactive cursor tilt, click pulse & drag-to-orbit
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
        anchor.addEventListener('pointerenter', () => { pointer.hovered = true; });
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

        // Compute clean exit visibility on both desktop (timeline end) and mobile (#capabilities top)
        let exitFade = sceneState.sceneFadeOut;
        if (capabilitiesSection) {
            const vh = window.innerHeight || 900;
            const capTop = capabilitiesSection.getBoundingClientRect().top;
            const domExit = THREE.MathUtils.clamp((vh * 0.98 - capTop) / (vh * 0.42), 0, 1);
            exitFade = Math.max(exitFade, domExit);
        }

        const alpha = 1.0 - THREE.MathUtils.smoothstep(exitFade, 0.0, 0.95);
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

        const zp = sceneState.zoomProgress;
        const op = sceneState.orbitProgress;
        const heroState = restHeroState;

        // Track scroll timeline cleanly with zero sluggish chase lag
        const centerX = THREE.MathUtils.lerp(heroState.cx, 0.50, zp);
        const centerY = THREE.MathUtils.lerp(heroState.cy, isDesktopViewport() ? 0.49 : 0.62, zp);

        // Refined expanded scale (1.06 keeps the blue horizon arch + singularity cleanly balanced behind cards)
        const targetZoomScale = isDesktopViewport() ? 1.06 - op * 0.06 : 1.24;
        const scale = THREE.MathUtils.lerp(heroState.scale, targetZoomScale, zp) * (1.0 - exitFade * 0.35);

        const scrollOrbitYaw = op * 0.68;
        const scrollPitch = zp * (isDesktopViewport() ? 0.16 : 0.10);

        const targetYaw = manualYaw + pointer.nx * 0.22 * (1.0 - zp * 0.5) + Math.sin(elapsed * 0.28) * 0.05 + scrollOrbitYaw;
        const targetPitch = THREE.MathUtils.clamp(
            manualPitch - pointer.ny * 0.12 * (1.0 - zp * 0.5) + Math.cos(elapsed * 0.34) * 0.02 + scrollPitch,
            -0.85,
            0.85
        );

        uniforms.uTime.value = elapsed;
        uniforms.uCenter.value.set(centerX, centerY);
        uniforms.uScale.value = scale;
        uniforms.uZoomed.value = zp;
        uniforms.uStarBoost.value = 1.0 + zp * 1.15;
        uniforms.uGlobalAlpha.value = alpha;
        uniforms.uTilt.value.x = THREE.MathUtils.lerp(uniforms.uTilt.value.x, targetYaw, 0.12);
        uniforms.uTilt.value.y = THREE.MathUtils.lerp(uniforms.uTilt.value.y, targetPitch, 0.12);
        uniforms.uPointer.value.x = THREE.MathUtils.lerp(uniforms.uPointer.value.x, pointer.nx, 0.08);
        uniforms.uPointer.value.y = THREE.MathUtils.lerp(uniforms.uPointer.value.y, pointer.ny, 0.08);
        uniforms.uHover.value = hoverBoost;
        uniforms.uPulse.value = pulseIntensity;

        renderer.render(scene, camera);
    }

    uniforms.uCenter.value.set(restHeroState.cx, restHeroState.cy);
    uniforms.uScale.value = restHeroState.scale;
    updateOrbitUI(0);

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', initCosmicJourney);
