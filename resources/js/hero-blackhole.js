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

const float RS = 0.34;          // Schwarzschild radius (critical shadow impact b_crit ~ 0.88)
const float R_HORIZON = 0.39;   // Event horizon capture radius
const float R_DISK_IN = 0.64;   // Innermost stable circular orbit glow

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

float fbmDetail(vec3 p) {
    float v = 0.0;
    float a = 0.58;
    for (int i = 0; i < 2; i++) {
        v += a * noise3(p);
        p = p * 2.24 + vec3(5.1, 2.7, 8.3);
        a *= 0.48;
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

vec4 sampleDisk(vec3 pos, vec3 dir, float time, float diskOut) {
    float r = length(pos.xz);
    if (r < R_DISK_IN || r > diskOut) return vec4(0.0);

    float tNorm = clamp((r - R_DISK_IN) / (diskOut - R_DISK_IN), 0.0, 1.0);
    float radialIn = smoothstep(R_DISK_IN, R_DISK_IN + mix(0.24, 0.16, uZoomed), r);
    float radialOut = 1.0 - smoothstep(diskOut - mix(0.85, 1.05, uZoomed), diskOut, r);
    float thickness = mix(0.035, 0.085, tNorm) * mix(1.0, 0.88, uZoomed);
    float vertical = exp(-(pos.y * pos.y) / (thickness * thickness));
    if (vertical < 0.008) return vec4(0.0);

    // Differential Keplerian orbital swirl (inner plasma spins faster)
    float angle = atan(pos.z, pos.x);
    float omega = 1.35 / pow(max(r, 0.45), 1.05);
    float spinAngle = angle + time * omega + mix(1.8, 2.35, uZoomed) / max(r, 0.45);

    vec3 sampleCoord = vec3(
        cos(spinAngle) * r * 1.45,
        pos.y * 4.0,
        sin(spinAngle) * r * 1.45
    );

    // Base 363ec3f crisp granular filament structure
    float filaments = fbmDisk(sampleCoord * 2.85);
    float fineGrain = noise3(vec3(cos(spinAngle * 2.0) * r * 13.0, pos.y * 20.0, sin(spinAngle * 2.0) * r * 13.0));
    float microSpecks = smoothstep(0.68, 0.95, noise3(vec3(r * 24.0, spinAngle * 10.0, pos.y * 26.0)));
    float rawLanes = 0.42 + 0.58 * pow(0.5 + 0.5 * sin(r * 20.0 - time * 1.15 + filaments * 4.4), 1.5);
    float innerSoft = smoothstep(R_DISK_IN, R_DISK_IN + 0.48, r);
    float lanes = mix(0.86, rawLanes, innerSoft);

    float density = radialIn * radialOut * vertical *
        (smoothstep(0.28, 0.88, filaments) * (0.45 + 0.72 * fineGrain) * lanes + microSpecks * 0.55);

    // Progressive high-detail turbulence, razor dust lanes & hot inner eddies as we zoom into #work
    float extraDetail = 0.0;
    float sparkCrest = 0.0;
    if (uZoomed > 0.02) {
        float detailOct = fbmDetail(sampleCoord * 6.2 + vec3(time * 0.06, 0.0, -time * 0.05));
        float shearLanes = 0.34 + 0.66 * pow(0.5 + 0.5 * sin(r * 34.0 - spinAngle * 2.0 - time * 1.35 + detailOct * 5.0), 1.9);
        float dustBreak = smoothstep(0.28, 0.84, detailOct);
        float innerEddies = smoothstep(R_DISK_IN + 0.55, R_DISK_IN + 0.08, r) *
            pow(0.5 + 0.5 * sin(spinAngle * 10.0 + r * 28.0 - time * 1.8 + filaments * 3.5), 2.2);
        float emberSpecks = smoothstep(0.76, 0.97, noise3(vec3(cos(spinAngle * 3.0) * r * 30.0, pos.y * 34.0, sin(spinAngle * 3.0) * r * 30.0)));

        extraDetail = radialIn * radialOut * vertical * (dustBreak * mix(0.82, shearLanes, innerSoft) * 0.46 + innerEddies * 0.24);
        sparkCrest = emberSpecks * radialIn * radialOut * vertical;
        density = mix(density, density * (0.76 + 0.52 * mix(0.85, shearLanes, innerSoft)) + extraDetail + sparkCrest * 0.38, uZoomed);
    }

    // Relativistic Doppler beaming balanced to keep approaching wing richly textured (no white blowout)
    vec3 tangentVel = normalize(vec3(-pos.z, 0.0, pos.x) + 1e-4);
    float doppler = dot(tangentVel, normalize(dir));
    float beam = pow(clamp(1.0 - doppler * mix(0.38, 0.30, uZoomed), 0.50, mix(1.46, 1.24, uZoomed)), 1.25);

    // Gravitational pulse ripple on click
    float shock = 0.0;
    if (uPulse > 0.001) {
        float pulseRadius = mix(R_DISK_IN, diskOut, 1.0 - uPulse);
        shock = exp(-pow((r - pulseRadius) * 4.5, 2.0)) * uPulse * 0.85;
    }

    // Signature sapphire-blue horizon core -> electric indigo/cyan filaments -> deep violet outer dust
    vec3 innerCore = mix(vec3(0.46, 0.82, 1.00), vec3(0.42, 0.78, 1.00), uZoomed * 0.55);
    vec3 midIndigo = vec3(0.22, 0.38, 0.96);
    vec3 midCyan   = vec3(0.06, 0.70, 0.94);
    vec3 outerDust = mix(vec3(0.32, 0.36, 0.78), vec3(0.20, 0.26, 0.72), uZoomed * 0.6);

    vec3 col = mix(innerCore, mix(midIndigo, midCyan, clamp(0.5 + doppler * 0.5, 0.0, 1.0)), smoothstep(0.0, 0.38, tNorm));
    col = mix(col, outerDust, smoothstep(0.48, 1.0, tNorm) * 0.72);
    col += vec3(0.55, 0.86, 1.0) * microSpecks * mix(0.65, 0.48, uZoomed);
    col += vec3(0.68, 0.90, 1.0) * (sparkCrest * 0.82 + extraDetail * 0.28) * uZoomed;
    col += vec3(0.42, 0.72, 1.0) * shock;

    // Rich crisp luminance when zoomed (never dimmed behind cards, never clipped white)
    float stageBoost = mix(1.0, 1.02, uZoomed);
    float intensity = density * beam * (2.00 + uHover * 0.40) * stageBoost + shock * radialOut * vertical * 0.75;
    return vec4(col * intensity, clamp(density * mix(1.45, 1.50, uZoomed), 0.0, 1.0));
}

vec3 sampleCosmicField(vec3 dir, float boost) {
    vec3 p1 = dir * 56.0;
    vec3 cell1 = floor(p1);
    vec3 f1 = fract(p1) - 0.5;
    float rnd1 = hash31(cell1);
    vec3 col = vec3(0.0);

    if (rnd1 > 0.968) {
        float spark = smoothstep(0.22, 0.02, length(f1));
        vec3 starTint = mix(vec3(0.65, 0.82, 1.0), vec3(0.95, 0.90, 0.82), fract(rnd1 * 37.0));
        col += starTint * spark * (0.26 + 0.58 * fract(rnd1 * 19.0)) * boost;
    }

    // Deep-field cosmic dust stars revealed during empty-space flight & grand #work stage
    if (boost > 1.05) {
        vec3 p2 = dir * 96.0;
        vec3 cell2 = floor(p2);
        vec3 f2 = fract(p2) - 0.5;
        float rnd2 = hash31(cell2 + 13.7);
        if (rnd2 > 0.968) {
            float spark2 = smoothstep(0.18, 0.02, length(f2));
            col += vec3(0.60, 0.80, 1.0) * spark2 * 0.48 * (boost - 1.0);
        }

        vec3 p3 = dir * 140.0;
        vec3 cell3 = floor(p3);
        vec3 f3 = fract(p3) - 0.5;
        float rnd3 = hash31(cell3 + 41.2);
        if (rnd3 > 0.976) {
            float spark3 = smoothstep(0.16, 0.02, length(f3));
            col += vec3(0.45, 0.65, 1.0) * spark3 * 0.36 * (boost - 1.0);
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

    // Hero stays cleanly vignetted to match 363ec3f; zoomed #work opens wide so huge wings & stars fill the screen
    float localRadius = length(p) / mix(1.14, 2.30, uZoomed);
    float vignette = 1.0 - smoothstep(0.72, 1.06, localRadius);
    if (vignette <= 0.001) {
        gl_FragColor = vec4(0.0);
        return;
    }

    float diskOut = mix(2.42, 3.08, uZoomed);

    mat3 viewRot = rotY(uTilt.x) * rotX(uTilt.y) * rotZ(-0.18 + uZoomed * 0.04 + uPointer.x * 0.06 * (1.0 - uZoomed * 0.45));
    vec3 ro = viewRot * vec3(0.0, 0.0, -5.6);
    vec3 rd = normalize(viewRot * normalize(vec3(p * 0.43, 1.0)));

    // Sub-step jitter eliminates concentric integration banding; softer flicker when zoomed huge
    float jitterScale = mix(0.032, 0.018, uZoomed);
    float jitter = hash21(gl_FragCoord.xy + fract(uTime) * 17.0) * jitterScale;
    vec3 pos = ro + rd * jitter;
    vec3 dir = rd;
    vec3 h = cross(pos, dir);
    float h2 = dot(h, h);

    vec3 accumColor = vec3(0.0);
    float accumAlpha = 0.0;
    float minR = 100.0;
    bool hitHorizon = false;

    for (int i = 0; i < 116; i++) {
        float r = length(pos);
        minR = min(minR, r);

        if (r < R_HORIZON) {
            hitHorizon = true;
            break;
        }
        if (r > 8.2 && dot(pos, dir) > 0.0) {
            break;
        }

        // Exact Schwarzschild null-geodesic bending term
        float r5 = r * r * r * r * r + 0.0005;
        vec3 accel = -1.5 * RS * h2 * pos / r5;

        // Smooth continuous step length near equatorial plane (crisp filaments with zero ripple cliffs)
        float baseStep = clamp(r * mix(0.062, 0.042, uZoomed), mix(0.020, 0.014, uZoomed), mix(0.18, 0.12, uZoomed));
        float planeFactor = smoothstep(0.0, 0.28, abs(pos.y));
        float diskCap = mix(mix(0.030, 0.020, uZoomed), baseStep, planeFactor);
        float stepLen = mix(diskCap, baseStep, smoothstep(diskOut - 0.15, diskOut + 0.45, r));

        vec4 disk = sampleDisk(pos, dir, uTime, diskOut);
        if (disk.a > 0.001) {
            float transmit = 1.0 - accumAlpha;
            accumColor += disk.rgb * stepLen * 5.6 * transmit;
            accumAlpha += disk.a * stepLen * 2.35 * transmit;
            if (accumAlpha > 0.985) break;
        }

        dir = normalize(dir + accel * stepLen);
        pos += dir * stepLen;
    }

    // Crisp dual sapphire photon rings strictly outside the pitch-black event horizon shadow
    if (!hitHorizon) {
        float grainMod = 0.92 + 0.16 * hash31(dir * 52.0 + uTime * 0.28);
        float photonRing = exp(-pow((minR - (R_HORIZON + mix(0.13, 0.115, uZoomed))) * mix(15.0, 26.0, uZoomed), 2.0));
        float secondaryRing = exp(-pow((minR - (R_HORIZON + 0.175)) * 13.0, 2.0)) * uZoomed;
        float blueAura   = exp(-pow((minR - (R_HORIZON + mix(0.18, 0.24, uZoomed))) * mix(7.5, 5.2, uZoomed), 2.0));

        vec3 photonCol = mix(vec3(0.16, 0.44, 1.0), vec3(0.56, 0.88, 1.0), clamp(photonRing, 0.0, 1.0));
        vec3 secondaryCol = vec3(0.24, 0.56, 1.0);
        float ringBoost = mix(1.0, 1.14, uZoomed);
        float outsideFade = smoothstep(R_HORIZON + 0.01, R_HORIZON + 0.09, minR);

        accumColor += (photonCol * (photonRing * 0.68 + blueAura * 0.24) + secondaryCol * secondaryRing * 0.44)
            * grainMod * ringBoost * outsideFade * (1.0 + uHover * 0.26 + uPulse * 0.42) * (1.0 - accumAlpha * 0.45);

        vec3 stars = sampleCosmicField(dir, uStarBoost);
        accumColor += stars * (1.0 - accumAlpha) * smoothstep(R_HORIZON + 0.05, R_HORIZON + 0.35, minR);
    }

    vec3 finalRgb = acesFilm(accumColor * mix(1.12, 1.04, uZoomed));
    float luma = dot(finalRgb, vec3(0.299, 0.587, 0.114));
    float finalAlpha = clamp(max(accumAlpha, smoothstep(0.015, 0.28, luma)) * vignette, 0.0, 1.0) * uGlobalAlpha;

    // Pure pitch-black shadow core strictly inside event horizon
    if (hitHorizon) {
        finalAlpha = max(finalAlpha, 0.99 * vignette * uGlobalAlpha);
    }

    gl_FragColor = vec4(finalRgb * vignette * uGlobalAlpha, finalAlpha);
}
`;

const PROJECTS_DATA = [
    {
        index: '01',
        title: 'PulseFin Analytics',
        tags: 'Web • Data Viz • Laravel • Motion',
        metric: '+310% Engagement',
        metricClass: 'text-emerald-300',
        image: '/images/projects/project-fintech.jpg',
        alt: 'PulseFin Analytics Dashboard',
        summary: 'Real-time portfolio telemetry platform engineered for zero-lag filtering across millions of financial ticks with fluid glassmorphic charts.',
        highlights: [
            { label: 'Outcome', value: '+310% Engagement' },
            { label: 'Latency', value: '< 120ms Queries' },
            { label: 'Stack', value: 'Laravel • Vite • WebGL' },
        ],
    },
    {
        index: '02',
        title: 'Aether Cloud Console',
        tags: 'Systems • UI/UX • Architecture • API',
        metric: '350ms Load Time',
        metricClass: 'text-cyan-300',
        image: '/images/projects/project-cloud.jpg',
        alt: 'Aether Cloud Console Architecture',
        summary: 'Unified observability and deployment console translating multi-region cluster metrics into crisp visual status pipelines and rapid actions.',
        highlights: [
            { label: 'Speed', value: '350ms Load Time' },
            { label: 'Uptime', value: '99.98% SLA' },
            { label: 'Stack', value: 'APIs • MySQL • Tailwind' },
        ],
    },
    {
        index: '03',
        title: 'Veloce Commerce',
        tags: 'E-Commerce • Checkout • Speed • SEO',
        metric: '4.8% Checkout Rate',
        metricClass: 'text-amber-300',
        image: '/images/projects/project-commerce.jpg',
        alt: 'Veloce Commerce Storefront',
        summary: 'High-velocity luxury storefront engineered for instant product transitions, streamlined one-page checkout, and top Core Web Vitals scores.',
        highlights: [
            { label: 'Conversion', value: '4.8% Checkout Rate' },
            { label: 'Performance', value: '98 Lighthouse' },
            { label: 'Stack', value: 'Blade • Vite • GSAP' },
        ],
    },
    {
        index: '04',
        title: 'Nexus AI Ops',
        tags: 'Automation • Pipeline • Full-Stack',
        metric: '-64% Manual Ops',
        metricClass: 'text-indigo-300',
        image: '/images/projects/project-ai-ops.jpg',
        alt: 'Nexus AI Operations Pipeline',
        summary: 'Automated operations hub orchestrating ingestion webhooks, human-in-the-loop approvals, and live anomaly alerts inside one calm interface.',
        highlights: [
            { label: 'Efficiency', value: '-64% Manual Ops' },
            { label: 'Throughput', value: '18k Jobs / hr' },
            { label: 'Stack', value: 'Queues • REST • Motion' },
        ],
    },
];

function initCosmicJourney() {
    const canvas = document.getElementById('cosmic-blackhole');
    const heroSection = document.getElementById('hero-section');
    const heroCopyWrap = document.getElementById('hero-copy-wrap');
    const heroStackWrap = document.getElementById('hero-stack-wrap');
    const anchor = document.getElementById('hero-blackhole-anchor');
    const workSection = document.getElementById('work');
    const workPinStage = document.getElementById('work-pin-stage');
    const orbitalStage = document.getElementById('work-orbital-stage');
    const capabilitiesSection = document.getElementById('capabilities');
    const orbitCards = Array.from(document.querySelectorAll('[data-orbit-card]'));
    const orbitCounter = document.getElementById('orbit-active-index');

    // Expandable Project Modal elements — portal straight to document.body so NO stacking context overlaps it
    const modal = document.getElementById('project-expand-modal');
    if (modal && modal.parentElement !== document.body) {
        document.body.appendChild(modal);
    }
    const modalBackdrop = document.getElementById('project-modal-backdrop');
    const modalCard = document.getElementById('project-modal-card');
    const modalImage = document.getElementById('project-modal-image');
    const modalIndex = document.getElementById('project-modal-index');
    const modalMetric = document.getElementById('project-modal-metric');
    const modalTags = document.getElementById('project-modal-tags');
    const modalTitle = document.getElementById('project-modal-title');
    const modalSummary = document.getElementById('project-modal-summary');
    const modalHighlights = document.getElementById('project-modal-highlights');
    const modalClose = document.getElementById('project-modal-close');
    const modalPrev = document.getElementById('project-modal-prev');
    const modalNext = document.getElementById('project-modal-next');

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
        const cap = window.innerWidth > 1440 ? 1.35 : 1.5;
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
        const scale = 1.12 * (vh / Math.max(fitDim, 240));
        return { cx, cy, scale };
    }
    let restHeroState = computeRestHeroState();

    // Unified single-scene timeline state driven directly by ScrollTrigger
    const sceneState = {
        zoomProgress: 0,    // 0 -> 1 smoothly across Hero -> empty cosmic space -> #work
        orbitProgress: 0,   // 0 -> 1 gently orbiting compact satellites around the massive black hole
        sceneFadeOut: 0,
    };

    let activeCardIndex = 0;
    let modalOpenIndex = -1;

    function updateOrbitUI(activeIdx) {
        if (orbitCounter) {
            orbitCounter.textContent = `0${activeIdx + 1}`;
        }
    }

    // Populate and open the smoked-glass expanded project modal
    function openProjectModal(idx) {
        if (!modal || !PROJECTS_DATA[idx]) return;
        const project = PROJECTS_DATA[idx];
        modalOpenIndex = idx;

        if (modalImage) {
            modalImage.src = project.image;
            modalImage.alt = project.alt;
        }
        if (modalIndex) modalIndex.textContent = `${project.index} / 0${PROJECTS_DATA.length}`;
        if (modalMetric) {
            modalMetric.textContent = project.metric;
            modalMetric.className = `glass-pill px-3 py-1 rounded-full font-mono text-[11px] ${project.metricClass}`;
        }
        if (modalTags) modalTags.textContent = project.tags;
        if (modalTitle) modalTitle.textContent = project.title;
        if (modalSummary) modalSummary.textContent = project.summary;
        if (modalHighlights) {
            modalHighlights.innerHTML = project.highlights
                .map(
                    (h) => `
                    <div class="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5">
                        <div class="font-mono text-[10px] uppercase tracking-wider text-slate-500">${h.label}</div>
                        <div class="font-mono text-xs font-semibold text-white mt-0.5">${h.value}</div>
                    </div>`
                )
                .join('');
        }

        modal.classList.remove('hidden');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        if (modalBackdrop) {
            modalBackdrop.style.opacity = '1';
        }
        if (modalCard) {
            modalCard.style.opacity = '1';
            modalCard.style.transform = 'translateY(0) scale(1)';
        }
    }

    function closeProjectModal() {
        if (!modal || modalOpenIndex === -1) return;
        modalOpenIndex = -1;

        if (modalBackdrop) modalBackdrop.style.opacity = '0';
        if (modalCard) {
            modalCard.style.opacity = '0';
            modalCard.style.transform = 'translateY(12px) scale(0.97)';
        }

        modal.classList.add('hidden');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    if (modalClose) modalClose.addEventListener('click', closeProjectModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);
    if (modalPrev) {
        modalPrev.addEventListener('click', () => {
            const nextIdx = (modalOpenIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length;
            openProjectModal(nextIdx);
        });
    }
    if (modalNext) {
        modalNext.addEventListener('click', () => {
            const nextIdx = (modalOpenIndex + 1) % PROJECTS_DATA.length;
            openProjectModal(nextIdx);
        });
    }
    window.addEventListener('keydown', (e) => {
        if (modalOpenIndex === -1) return;
        if (e.key === 'Escape') closeProjectModal();
        if (e.key === 'ArrowLeft') openProjectModal((modalOpenIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length);
        if (e.key === 'ArrowRight') openProjectModal((modalOpenIndex + 1) % PROJECTS_DATA.length);
    });

    // Wide tilted elliptical orbit keeping the colossal black hole shadow & photon arches completely unobstructed
    function layoutOrbitalCards(progress) {
        if (!orbitCards.length || !orbitalStage) return;

        if (!isDesktopViewport()) {
            orbitCards.forEach((card) => {
                card.style.transform = '';
                card.style.opacity = '';
                card.style.zIndex = '';
                card.style.pointerEvents = '';
            });
            return;
        }

        const vh = window.innerHeight || 900;
        const stageW = orbitalStage.clientWidth || 1200;
        const stageH = orbitalStage.clientHeight || vh;

        // Wide perimeter ellipse framing the outer tips of the massive black hole
        const rx = Math.min(stageW * 0.415, 535);
        const ry = Math.min(stageH * 0.34, vh < 720 ? 205 : 270);
        const centerOffsetY = vh < 720 ? 26 : 16;
        const tiltRad = -0.14; // subtle counter-tilt echoing the Gargantua accretion plane
        const cosTilt = Math.cos(tiltRad);
        const sinTilt = Math.sin(tiltRad);

        let bestFront = -2;
        let bestIdx = 0;

        orbitCards.forEach((card, i) => {
            // Sweeps smoothly counter-clockwise through all 4 satellites across the runway
            const theta = (i * Math.PI * 0.5) - progress * (Math.PI * 1.5);
            const sinT = Math.sin(theta);
            const cosT = Math.cos(theta); // +1 = closest bottom-front, -1 = farthest top-back

            if (cosT > bestFront) {
                bestFront = cosT;
                bestIdx = i;
            }

            // Raw tilted ellipse position around the unobstructed singularity
            const ex = sinT * rx;
            const ey = cosT * ry;
            const x = ex * cosTilt - ey * sinTilt;
            const y = ex * sinTilt + ey * cosTilt + centerOffsetY;

            // Depth hierarchy: all 4 satellites stay visible orbiting the grand monument
            const depthNorm = (cosT + 1.0) * 0.5; // 0 (back/top) -> 1 (front/bottom)
            const scale = (vh < 720 ? 0.68 : 0.72) + depthNorm * (vh < 720 ? 0.24 : 0.28);
            const opacity = 0.62 + depthNorm * 0.38;
            const zIndex = Math.round(14 + depthNorm * 26);

            card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
            card.style.opacity = opacity.toFixed(3);
            card.style.zIndex = String(zIndex);
            card.style.pointerEvents = 'auto';

            const frame = card.querySelector('[data-orbit-frame]');
            if (frame) {
                const isFocused = cosT > 0.76;
                frame.classList.toggle('border-sky-400/55', isFocused);
                frame.classList.toggle('border-white/[0.12]', !isFocused);
                frame.classList.toggle('shadow-[0_24px_60px_rgba(0,0,0,0.92),0_0_26px_rgba(56,189,248,0.20)]', isFocused);
            }
        });

        if (bestIdx !== activeCardIndex) {
            activeCardIndex = bestIdx;
            updateOrbitUI(bestIdx);
        }
    }

    let workPinTrigger = null;

    function setupScrollChoreography() {
        ScrollTrigger.getAll().forEach((t) => {
            if (t.vars?.id?.startsWith('cosmic-')) t.kill();
        });
        workPinTrigger = null;

        [heroCopyWrap, heroStackWrap, workPinStage].forEach((el) => {
            if (el) {
                el.style.opacity = '';
                el.style.transform = '';
                el.style.pointerEvents = '';
            }
        });

        if (!heroSection || !workSection || !workPinStage) return;

        if (isDesktopViewport()) {
            workPinStage.classList.add('is-orbital-active');

            // Phase 1a: Gently fade Hero copy & stack strip out before zoom crosses center
            if (heroCopyWrap) {
                gsap.to(heroCopyWrap, {
                    opacity: 0,
                    y: -28,
                    ease: 'sine.inOut',
                    scrollTrigger: {
                        id: 'cosmic-hero-copy',
                        trigger: heroSection,
                        start: 'top top',
                        end: 'bottom 34%',
                        scrub: 0.65,
                    },
                });
            }
            if (heroStackWrap) {
                gsap.to(heroStackWrap, {
                    opacity: 0,
                    y: -16,
                    ease: 'sine.inOut',
                    scrollTrigger: {
                        id: 'cosmic-hero-stack',
                        trigger: heroSection,
                        start: 'top top',
                        end: 'bottom 44%',
                        scrub: 0.6,
                    },
                });
            }

            // Phase 1b: Effortless, gradual zoom & detail enhancement across empty 115vh cosmic corridor
            gsap.to(sceneState, {
                zoomProgress: 1,
                ease: 'sine.inOut',
                scrollTrigger: {
                    id: 'cosmic-zoom',
                    trigger: heroSection,
                    start: 'top top',
                    endTrigger: workSection,
                    end: 'top top',
                    scrub: 0.85,
                },
            });

            // Phase 2a: Compact satellites + minimal title softly fade in around the grand black hole
            gsap.fromTo(
                workPinStage,
                { opacity: 0, y: 18 },
                {
                    opacity: 1,
                    y: 0,
                    ease: 'sine.out',
                    scrollTrigger: {
                        id: 'cosmic-work-enter',
                        trigger: workSection,
                        start: 'top 58%',
                        end: 'top 6%',
                        scrub: 0.65,
                    },
                }
            );

            // Phase 2b: Pin #work-pin-stage for an unhurried, silky full orbital showcase
            workPinTrigger = ScrollTrigger.create({
                id: 'cosmic-orbit-pin',
                trigger: workPinStage,
                start: 'top top',
                end: '+=3200',
                pin: true,
                scrub: 0.85,
                anticipatePin: 1,
                onUpdate: (self) => {
                    sceneState.orbitProgress = self.progress;
                    layoutOrbitalCards(self.progress);
                },
            });

            layoutOrbitalCards(sceneState.orbitProgress);
        } else {
            workPinStage.classList.remove('is-orbital-active');

            gsap.to(sceneState, {
                zoomProgress: 1,
                ease: 'none',
                scrollTrigger: {
                    id: 'cosmic-zoom-mobile',
                    trigger: heroSection,
                    start: 'top top',
                    endTrigger: workSection,
                    end: 'top 30%',
                    scrub: 0.65,
                },
            });

            layoutOrbitalCards(0);
        }

        ScrollTrigger.refresh();
    }

    function scrollToOrbitIndex(idx) {
        if (!workPinTrigger) return;
        const targetProgress = idx / Math.max(orbitCards.length - 1, 1);
        const targetY = workPinTrigger.start + (workPinTrigger.end - workPinTrigger.start) * targetProgress;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
    }

    // Hero "Explore Work" smoothly glides straight into the grand black hole orbital stage
    document.querySelectorAll('a[href="#work"]').forEach((link) => {
        link.addEventListener('click', (e) => {
            if (workPinTrigger && isDesktopViewport()) {
                e.preventDefault();
                scrollToOrbitIndex(0);
            }
        });
    });

    // Clicking ANY orbiting project satellite opens its crisp expanded smoked-glass modal
    orbitCards.forEach((card, idx) => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            openProjectModal(idx);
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
            setupScrollChoreography();
        }

        layoutOrbitalCards(sceneState.orbitProgress);
        ScrollTrigger.refresh();
        restHeroState = computeRestHeroState();
    }

    setupScrollChoreography();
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

        // Pause heavy WebGL raymarch while expanded modal covers viewport (instant buttery modal UX)
        if (modalOpenIndex !== -1) {
            lastTime = now;
            return;
        }

        // Clean exit visibility when scrolling into #capabilities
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
        const vh = window.innerHeight || 900;

        // Smooth glide directly driven by GSAP-scrubbed zoomProgress (no competing double-lerp lag)
        const centerX = THREE.MathUtils.lerp(heroState.cx, 0.50, zp);
        const targetCenterY = isDesktopViewport() ? (vh < 720 ? 0.46 : 0.49) : 0.60;
        const centerY = THREE.MathUtils.lerp(heroState.cy, targetCenterY, zp);

        // Grand monumental scale in #work while framing outer wings cleanly with deep cosmic space
        const targetZoomScale = isDesktopViewport()
            ? (vh < 720 ? 0.88 : 0.85) - op * 0.025
            : 1.06;
        const scale = THREE.MathUtils.lerp(heroState.scale, targetZoomScale, zp) * (1.0 - exitFade * 0.28);

        const scrollOrbitYaw = op * 0.78;
        const scrollPitch = zp * (isDesktopViewport() ? 0.12 : 0.08);

        const targetYaw = manualYaw + pointer.nx * 0.28 * (1.0 - zp * 0.45) + Math.sin(elapsed * 0.28) * 0.055 + scrollOrbitYaw;
        const targetPitch = THREE.MathUtils.clamp(
            manualPitch - pointer.ny * 0.16 * (1.0 - zp * 0.45) + Math.cos(elapsed * 0.34) * 0.025 + scrollPitch,
            -0.82,
            0.82
        );

        uniforms.uTime.value = elapsed;
        uniforms.uCenter.value.set(centerX, centerY);
        uniforms.uScale.value = scale;
        uniforms.uZoomed.value = zp;
        uniforms.uStarBoost.value = 1.0 + zp * 1.35;
        uniforms.uGlobalAlpha.value = alpha;
        uniforms.uTilt.value.x = THREE.MathUtils.lerp(uniforms.uTilt.value.x, targetYaw, 0.09);
        uniforms.uTilt.value.y = THREE.MathUtils.lerp(uniforms.uTilt.value.y, targetPitch, 0.09);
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
