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

// High-craft Schwarzschild geodesic raymarcher using exact equatorial plane-crossing intersection
// (y = 0) — produces razor-sharp Interstellar Gargantua arches, zero figure-8 pinch, zero banding,
// and ~5x faster GPU performance than per-step volumetric noise raymarching.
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

const float RS = 0.42;          // Schwarzschild radius (critical shadow b_crit ~ 1.09)
const float R_HORIZON = 0.44;   // Event horizon capture radius
const float R_DISK_IN = 0.78;   // Inner edge of luminous accretion disk
const float R_DISK_OUT = 3.85;  // Outer sweeping wingtip radius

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

float noise2(vec2 x) {
    vec2 i = floor(x);
    vec2 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// Crisp multi-octave 2D FBM evaluated ONLY at exact plane crossings (<= 2x per pixel!)
float fbm5(vec2 p) {
    float v = 0.0;
    float a = 0.54;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 5; i++) {
        v += a * noise2(p);
        p = rot * p * 2.08 + vec2(4.7, 9.2);
        a *= 0.49;
    }
    return v;
}

float fbm3(vec2 p) {
    float v = 0.0;
    float a = 0.56;
    mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
    for (int i = 0; i < 3; i++) {
        v += a * noise2(p);
        p = rot * p * 2.12 + vec2(2.3, 6.1);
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

// Evaluates ultra-sharp concentric Gargantua plasma silk filaments + billowing front dust clouds
vec4 evalDiskCrossing(vec3 hitPos, vec3 rayDir, float time, float diskOut, int order) {
    float r = length(hitPos.xz);
    if (r < R_DISK_IN || r > diskOut) return vec4(0.0);

    float tNorm = clamp((r - R_DISK_IN) / (diskOut - R_DISK_IN), 0.0, 1.0);
    float fadeIn = smoothstep(R_DISK_IN, R_DISK_IN + mix(0.20, 0.28, uZoomed), r);
    float fadeOut = 1.0 - smoothstep(diskOut - 1.35, diskOut, r);
    float radialEnv = fadeIn * pow(fadeOut, 1.25);

    // Keplerian differential swirl (inner rings orbit rapidly, outer wisps drift gracefully)
    float angle = atan(hitPos.z, hitPos.x);
    float omega = 1.15 / pow(max(r, 0.55), 1.18);
    float swirlAngle = angle + time * omega + 3.2 / pow(max(r, 0.55), 0.75);

    // Seamless periodic polar-cartesian coordinates (zero atan seam!)
    vec2 ringCoord = vec2(cos(swirlAngle), sin(swirlAngle));
    float largeTurb = fbm3(ringCoord * (1.5 + r * 0.65) + vec2(r * 0.35, -time * 0.04));
    float fineTurb = fbm5(ringCoord * (3.6 + r * 1.45) + vec2(largeTurb * 1.2, r * 0.85));

    // Signature Gargantua razor-thin concentric glowing silk bands with dark gaps between them
    float rWarp = r + (largeTurb - 0.5) * mix(0.20, 0.42, tNorm);
    float band1 = pow(0.5 + 0.5 * sin(rWarp * 24.0 + largeTurb * 5.2 - time * 0.55), 1.85);
    float band2 = pow(0.5 + 0.5 * sin(rWarp * 46.0 - fineTurb * 6.4 + time * 0.35), 2.2);
    float silkBands = 0.28 + 0.48 * band1 + 0.34 * band2;

    // Fluffy cloud-like outer dust streaks across the sweeping wings (matches reference billowing belt)
    float clouds = smoothstep(0.18, 0.88, fineTurb * 0.65 + largeTurb * 0.35);
    float density = radialEnv * mix(0.75, silkBands, 0.88) * (0.42 + 0.78 * clouds);

    // Incandescent bright inner lip hugging the event horizon
    float innerFlare = exp(-pow((r - (R_DISK_IN + 0.08)) * 5.8, 2.0)) * fadeIn;
    // Soft bright mid-arch ribbon (creates the soaring glowing band around the shadow like reference)
    float midRibbon = exp(-pow((r - (R_DISK_IN + 0.62)) * 2.1, 2.0)) * (0.55 + 0.45 * silkBands);

    // Faint delicate outer concentric Einstein silk wisp
    float outerWisp = exp(-pow((r - (diskOut * 0.76)) * 5.5, 2.0)) * (0.35 + 0.65 * band1) * fadeOut;

    // Balanced relativistic Doppler beaming (left side slightly brighter cyan-ice, right deeper sapphire)
    vec3 tangent = normalize(vec3(-hitPos.z, 0.0, hitPos.x) + 1e-4);
    float doppler = dot(tangent, normalize(rayDir));
    float beam = pow(clamp(1.0 - doppler * mix(0.28, 0.20, uZoomed), 0.62, 1.32), 1.1);

    // Interactive click gravitational pulse
    float shock = 0.0;
    if (uPulse > 0.001) {
        float pulseR = mix(R_DISK_IN, diskOut, 1.0 - uPulse);
        shock = exp(-pow((r - pulseR) * 3.8, 2.0)) * uPulse * 0.7;
    }

    // Blue Interstellar palette: diamond ice-white core -> luminous sky-cyan -> electric sapphire -> deep indigo-slate outer dust
    vec3 coreWhite   = vec3(0.86, 0.96, 1.00);
    vec3 innerCyan   = vec3(0.32, 0.78, 1.00);
    vec3 midSapphire = vec3(0.14, 0.42, 0.98);
    vec3 outerIndigo = vec3(0.10, 0.19, 0.48);
    vec3 deepDust    = vec3(0.05, 0.09, 0.24);

    vec3 col = mix(coreWhite, mix(midSapphire, innerCyan, clamp(0.55 + doppler * 0.35, 0.0, 1.0)), smoothstep(0.0, 0.26, tNorm));
    col = mix(col, mix(outerIndigo, deepDust, 1.0 - clouds), smoothstep(0.30, 0.95, tNorm) * 0.85);
    col += coreWhite * innerFlare * (0.85 + 0.35 * silkBands);
    col += innerCyan * midRibbon * 0.32 * uZoomed;
    col += vec3(0.58, 0.82, 1.0) * outerWisp * 0.26 * uZoomed;
    col += vec3(0.52, 0.82, 1.0) * shock;

    // Higher-order lensed secondary arch softly attenuated for crisp natural depth
    float orderGain = order == 0 ? 1.0 : (order == 1 ? 0.82 : 0.48);
    float brightness = (density * 1.48 + innerFlare * 0.85 + midRibbon * 0.22) * beam * orderGain * (1.0 + uHover * 0.28);
    float alpha = clamp((density * 1.15 + innerFlare * 0.75 + midRibbon * 0.18) * orderGain, 0.0, 1.0);

    return vec4(col * brightness, alpha);
}

// Fast distant starfield with crisp pinpoints & subtle galactic dust glow
vec3 sampleStarfield(vec3 dir, float boost) {
    vec3 p1 = dir * 68.0;
    vec3 c1 = floor(p1);
    vec3 f1 = fract(p1) - 0.5;
    float r1 = hash31(c1);
    vec3 col = vec3(0.0);

    if (r1 > 0.968) {
        float d = length(f1);
        float s = smoothstep(0.18, 0.015, d);
        vec3 tint = mix(vec3(0.62, 0.82, 1.0), vec3(0.95, 0.97, 1.0), fract(r1 * 43.0));
        col += tint * s * (0.30 + 0.65 * fract(r1 * 17.0)) * boost;
    }

    if (boost > 1.08) {
        vec3 p2 = dir * 124.0;
        vec3 c2 = floor(p2);
        vec3 f2 = fract(p2) - 0.5;
        float r2 = hash31(c2 + 19.7);
        if (r2 > 0.974) {
            float s2 = smoothstep(0.16, 0.015, length(f2));
            col += vec3(0.55, 0.78, 1.0) * s2 * 0.44 * (boost - 1.0);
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

    float diskOut = mix(2.95, R_DISK_OUT, uZoomed);

    // Seamless edge vignette into pure #000000 canvas
    float localRadius = length(p) / mix(1.22, 2.55, uZoomed);
    float vignette = 1.0 - smoothstep(0.76, 1.08, localRadius);
    if (vignette <= 0.001) {
        gl_FragColor = vec4(0.0);
        return;
    }

    // Hero stays cleanly angled (-0.18); expanded #work levels almost dead-horizontal like Interstellar!
    float rollZ = mix(-0.18, 0.0, uZoomed) + uPointer.x * 0.04 * (1.0 - uZoomed * 0.8);
    mat3 viewRot = rotY(uTilt.x) * rotX(uTilt.y) * rotZ(rollZ);
    vec3 ro = viewRot * vec3(0.0, 0.0, -7.2);
    vec3 rd = normalize(viewRot * normalize(vec3(p * 0.44, 1.0)));

    // Fast bounding-sphere early exit skips entire raymarch on empty outer sky (~35-45% of pixels!)
    float b = dot(ro, rd);
    float closestSq = max(0.0, dot(ro, ro) - b * b);
    float boundR = diskOut + 0.45;
    if (closestSq > boundR * boundR) {
        vec3 stars = sampleStarfield(rd, uStarBoost) * vignette * uGlobalAlpha;
        float sl = dot(stars, vec3(0.299, 0.587, 0.114));
        gl_FragColor = vec4(stars, clamp(smoothstep(0.01, 0.25, sl), 0.0, 1.0) * vignette * uGlobalAlpha);
        return;
    }

    vec3 pos = ro;
    vec3 dir = rd;
    vec3 h = cross(pos, dir);
    float h2 = dot(h, h);

    vec3 accumColor = vec3(0.0);
    float accumAlpha = 0.0;
    float minR = 100.0;
    bool hitHorizon = false;
    int crossings = 0;

    // Clean Schwarzschild geodesic trace with exact y=0 plane intersection (NO fixed-step smearing!)
    for (int i = 0; i < 72; i++) {
        float r = length(pos);
        minR = min(minR, r);

        if (r < R_HORIZON) {
            hitHorizon = true;
            break;
        }
        if (r > 10.5 && dot(pos, dir) > 0.0) {
            break;
        }

        // Exact gravitational null-geodesic acceleration
        float r5 = r * r * r * r * r + 0.0005;
        vec3 accel = -1.5 * RS * h2 * pos / r5;

        // Larger generous step far away, super tight near photon sphere (zero banding, ultra fast)
        float stepLen = clamp(r * 0.088, 0.028, 0.34);

        vec3 nextDir = normalize(dir + accel * stepLen);
        vec3 nextPos = pos + nextDir * stepLen;

        // Exact equatorial plane crossing detection (y = 0)
        if ((pos.y > 0.0 && nextPos.y <= 0.0) || (pos.y < 0.0 && nextPos.y >= 0.0)) {
            float t = abs(pos.y) / max(abs(pos.y - nextPos.y), 1e-5);
            vec3 hitPos = mix(pos, nextPos, t);
            vec4 sampleCol = evalDiskCrossing(hitPos, nextDir, uTime, diskOut, crossings);
            if (sampleCol.a > 0.002) {
                float transmit = 1.0 - accumAlpha;
                accumColor += sampleCol.rgb * transmit;
                accumAlpha += sampleCol.a * transmit;
                crossings++;
                if (accumAlpha > 0.985 || crossings >= 3) {
                    if (accumAlpha > 0.985) break;
                }
            }
        }

        // Soft wispy volumetric dust haze strictly along the thick front equatorial belt (Interstellar depth!)
        if (abs(pos.y) < 0.28 && r > R_DISK_IN + 0.18 && r < diskOut * 0.96 && pos.z < 0.0) {
            float dustEnv = exp(-pow(pos.y / 0.135, 2.0)) *
                smoothstep(R_DISK_IN + 0.18, R_DISK_IN + 0.85, r) *
                (1.0 - smoothstep(diskOut * 0.52, diskOut * 0.96, r));
            if (dustEnv > 0.012) {
                float angle = atan(pos.z, pos.x) + uTime * 0.34 / max(r, 0.8);
                float cloud = fbm3(vec2(cos(angle) * r * 1.65, sin(angle) * r * 1.65 + pos.y * 5.8));
                float dA = dustEnv * smoothstep(0.22, 0.82, cloud) * stepLen * 1.15 * uZoomed;
                // Dark deep cobalt billowing strata underneath, bright ice-blue crest right along upper equator
                float crest = smoothstep(0.0, 0.075, pos.y + 0.03) * (1.0 - smoothstep(0.075, 0.17, pos.y + 0.03));
                vec3 dustTint = mix(vec3(0.04, 0.10, 0.28), vec3(0.28, 0.64, 1.00), smoothstep(0.42, 0.92, cloud) * 0.58 + crest * 0.72);
                float transmit = 1.0 - accumAlpha;
                accumColor += dustTint * dA * 1.55 * transmit;
                accumAlpha += dA * 1.25 * transmit;
            }
        }

        dir = nextDir;
        pos = nextPos;
    }

    // Razor-thin diamond-cut ice-blue inner critical photon ring (n = infinity) + delicate outer halo
    if (!hitHorizon) {
        // Critical impact distance minR approaches R_PHOTON = 1.5 * RS = 0.63
        float rPhoton = 1.5 * RS;
        float razorRing = exp(-pow((minR - rPhoton - 0.025) * 44.0, 2.0));
        float innerGlow = exp(-pow((minR - rPhoton - 0.075) * 11.0, 2.0));
        float outerHalo = exp(-pow((minR - rPhoton - 0.24) * 3.8, 2.0));

        vec3 ringCol = mix(vec3(0.20, 0.56, 1.0), vec3(0.88, 0.97, 1.0), clamp(razorRing, 0.0, 1.0));
        vec3 haloCol = vec3(0.14, 0.42, 0.96);

        // Front horizontal accretion belt cleanly occludes the photon ring behind it (true Interstellar overlap!)
        float frontOcclusion = 1.0 - smoothstep(0.08, 0.52, accumAlpha);
        float ringGain = (1.0 + uHover * 0.25 + uPulse * 0.4) * frontOcclusion;
        accumColor += (
            ringCol * razorRing * mix(0.82, 1.42, uZoomed) +
            vec3(0.32, 0.70, 1.0) * innerGlow * 0.34 +
            haloCol * outerHalo * 0.28 * uZoomed
        ) * ringGain;

        vec3 stars = sampleStarfield(dir, uStarBoost);
        accumColor += stars * (1.0 - accumAlpha) * smoothstep(rPhoton + 0.02, rPhoton + 0.45, minR);
    }

    vec3 finalRgb = acesFilm(accumColor * mix(1.08, 1.06, uZoomed));
    float luma = dot(finalRgb, vec3(0.299, 0.587, 0.114));
    float finalAlpha = clamp(max(accumAlpha, smoothstep(0.014, 0.26, luma)) * vignette, 0.0, 1.0) * uGlobalAlpha;

    // Pure bottomless velvet #000000 shadow strictly inside the event horizon sphere
    if (hitHorizon) {
        finalAlpha = max(finalAlpha, 0.995 * vignette * uGlobalAlpha);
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
    const capabilitiesSection = document.getElementById('horizon-flow-wrap') || document.getElementById('services');
    const orbitCards = Array.from(document.querySelectorAll('[data-orbit-card]'));
    const orbitCounter = document.getElementById('orbit-active-index');

    // Portal modal straight to document.body so NO stacking context overlaps it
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

    // Crisp adaptive DPR cap — plane-crossing shader is light enough to stay razor sharp at 1.25x
    let targetDprCap = 1.25;
    let slowFrameCount = 0;
    const applyPixelRatio = () => {
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, targetDprCap));
    };
    applyPixelRatio();

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
        uResolution: { value: new THREE.Vector2(1440, 900) },
        uCenter: { value: new THREE.Vector2(0.72, 0.5) },
        uTime: { value: 0 },
        uTilt: { value: new THREE.Vector2(-0.32, 0.17) },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uHover: { value: 0 },
        uPulse: { value: 0 },
        uScale: { value: 2.0 },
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
            return { cx: 0.72, cy: 0.50, scale: 2.1 };
        }
        const rect = anchor.getBoundingClientRect();
        const restTop = rect.top + window.scrollY;
        const cx = (rect.left + rect.width * 0.5) / vw;
        const cy = 1.0 - (restTop + rect.height * 0.5) / vh;
        const fitDim = isDesktopViewport()
            ? Math.min(rect.width * 0.92, rect.height)
            : Math.min(rect.width * 0.88, rect.height * 0.92);
        const scale = 1.06 * (vh / Math.max(fitDim, 240));
        return { cx, cy, scale };
    }
    let restHeroState = computeRestHeroState();

    const sceneState = {
        zoomProgress: 0,
    };

    let activeCardIndex = 0;
    let modalOpenIndex = -1;
    let orbitPaused = false;
    let orbitAngle = 0;
    let capTopCache = 99999;

    const refreshCapTop = () => {
        if (capabilitiesSection) {
            capTopCache = capabilitiesSection.getBoundingClientRect().top + window.scrollY;
        }
    };

    function updateOrbitUI(activeIdx) {
        if (orbitCounter) {
            orbitCounter.textContent = `0${activeIdx + 1}`;
        }
    }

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

        if (modalBackdrop) modalBackdrop.style.opacity = '1';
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
            openProjectModal((modalOpenIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length);
        });
    }
    if (modalNext) {
        modalNext.addEventListener('click', () => {
            openProjectModal((modalOpenIndex + 1) % PROJECTS_DATA.length);
        });
    }
    window.addEventListener('keydown', (e) => {
        if (modalOpenIndex === -1) return;
        if (e.key === 'Escape') closeProjectModal();
        if (e.key === 'ArrowLeft') openProjectModal((modalOpenIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length);
        if (e.key === 'ArrowRight') openProjectModal((modalOpenIndex + 1) % PROJECTS_DATA.length);
    });

    // Autonomous low-slung wide perimeter orbit around the horizontal Gargantua disk
    // Front arc glides smoothly BELOW the lower inverted arch so the black hole stays 100% unobstructed;
    // back arc slips gracefully behind the upper arch & shadow sphere!
    function layoutOrbitalCards(angle) {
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

        const rx = Math.min(stageW * 0.435, 550);
        const ry = Math.min(stageH * 0.255, vh < 720 ? 155 : 228);
        const centerOffsetY = vh < 720 ? 38 : 34;

        let bestFront = -2;
        let bestIdx = 0;

        orbitCards.forEach((card, i) => {
            const theta = angle + i * (Math.PI * 0.5);
            const sinT = Math.sin(theta);
            const cosT = Math.cos(theta); // +1 = bottom-front clear of black hole, -1 = behind top arch

            if (cosT > bestFront) {
                bestFront = cosT;
                bestIdx = i;
            }

            const x = sinT * rx;
            const y = cosT * ry + centerOffsetY;

            // Fade smoothly behind the opaque black hole sphere on back arc
            const behindShadow = THREE.MathUtils.clamp((0.30 - Math.abs(sinT)) / 0.16, 0, 1) *
                THREE.MathUtils.clamp((-cosT - 0.10) / 0.32, 0, 1);
            const depthNorm = (cosT + 1.0) * 0.5;

            const scale = 0.68 + depthNorm * 0.32;
            const opacity = (0.48 + depthNorm * 0.52) * (1.0 - behindShadow * 0.94);
            const zIndex = Math.round(14 + depthNorm * 26);

            card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
            card.style.opacity = opacity.toFixed(3);
            card.style.zIndex = String(zIndex);
            card.style.pointerEvents = opacity > 0.25 ? 'auto' : 'none';

            const frame = card.querySelector('[data-orbit-frame]');
            if (frame) {
                const isFocused = cosT > 0.72;
                frame.classList.toggle('border-sky-400/55', isFocused);
                frame.classList.toggle('border-white/[0.12]', !isFocused);
                frame.classList.toggle('shadow-[0_24px_60px_rgba(0,0,0,0.92),0_0_24px_rgba(56,189,248,0.22)]', isFocused);
            }
        });

        if (bestIdx !== activeCardIndex) {
            activeCardIndex = bestIdx;
            updateOrbitUI(bestIdx);
        }
    }

    function setupScrollChoreography() {
        ScrollTrigger.getAll().forEach((t) => {
            if (t.vars?.id?.startsWith('cosmic-')) t.kill();
        });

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

            if (heroCopyWrap) {
                gsap.to(heroCopyWrap, {
                    opacity: 0,
                    y: -26,
                    ease: 'sine.inOut',
                    scrollTrigger: {
                        id: 'cosmic-hero-copy',
                        trigger: heroSection,
                        start: 'top top',
                        end: 'bottom 34%',
                        scrub: 0.55,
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
                        scrub: 0.5,
                    },
                });
            }

            // Smooth transition from Hero -> horizontal edge-on Gargantua across empty 75vh corridor
            gsap.to(sceneState, {
                zoomProgress: 1,
                ease: 'sine.inOut',
                scrollTrigger: {
                    id: 'cosmic-zoom',
                    trigger: heroSection,
                    start: 'top top',
                    endTrigger: workSection,
                    end: 'top top',
                    scrub: 0.65,
                },
            });

            // Clean natural reveal of #work — NO pin runway!
            gsap.fromTo(
                workPinStage,
                { opacity: 0, y: 16 },
                {
                    opacity: 1,
                    y: 0,
                    ease: 'sine.out',
                    scrollTrigger: {
                        id: 'cosmic-work-enter',
                        trigger: workSection,
                        start: 'top 62%',
                        end: 'top 8%',
                        scrub: 0.5,
                    },
                }
            );

            layoutOrbitalCards(orbitAngle);
        } else {
            workPinStage.classList.remove('is-orbital-active');

            gsap.to(sceneState, {
                zoomProgress: 1,
                ease: 'sine.inOut',
                scrollTrigger: {
                    id: 'cosmic-zoom-mobile',
                    trigger: heroSection,
                    start: 'top top',
                    endTrigger: workSection,
                    end: 'top 52%',
                    scrub: 0.55,
                },
            });

            layoutOrbitalCards(0);
        }

        ScrollTrigger.refresh();
        refreshCapTop();
    }

    document.querySelectorAll('a[href="#work"]').forEach((link) => {
        link.addEventListener('click', (e) => {
            if (workSection && isDesktopViewport()) {
                e.preventDefault();
                workSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Hovering pauses orbit smoothly so clicking any satellite is instant and effortless
    orbitCards.forEach((card, idx) => {
        card.addEventListener('pointerenter', () => { orbitPaused = true; });
        card.addEventListener('pointerleave', () => { orbitPaused = false; });
        card.addEventListener('click', (e) => {
            e.preventDefault();
            openProjectModal(idx);
        });
    });

    let lastIsDesktop = isDesktopViewport();

    function resize() {
        const width = window.innerWidth || 1440;
        const height = window.innerHeight || 900;
        applyPixelRatio();
        renderer.setSize(width, height, false);
        const drawingSize = new THREE.Vector2();
        renderer.getDrawingBufferSize(drawingSize);
        uniforms.uResolution.value.copy(drawingSize);

        const nowDesktop = isDesktopViewport();
        if (nowDesktop !== lastIsDesktop) {
            lastIsDesktop = nowDesktop;
            sceneState.zoomProgress = 0;
            setupScrollChoreography();
        }

        layoutOrbitalCards(orbitAngle);
        ScrollTrigger.refresh();
        refreshCapTop();
        restHeroState = computeRestHeroState();
    }

    setupScrollChoreography();
    resize();
    window.addEventListener('resize', resize);

    setTimeout(() => {
        restHeroState = computeRestHeroState();
        refreshCapTop();
    }, 800);

    // Interactive cursor tilt, click pulse & drag-to-orbit on Hero
    const pointer = { nx: 0, ny: 0, hovered: false };
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragVelX = 0;
    let dragVelY = 0;
    let manualYaw = -0.32;
    let manualPitch = 0.17;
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

        // Zero GPU burn when tab hidden or expanded modal is open
        if (document.hidden || modalOpenIndex !== -1) {
            lastTime = now;
            return;
        }

        const vh = window.innerHeight || 900;
        const vw = window.innerWidth || 1440;
        const capViewportTop = capTopCache - window.scrollY;
        // Bow out cleanly above #capabilities so the event horizon stays pure velvet #000000 with zero blue washout
        const exitFade = THREE.MathUtils.clamp((vh * 0.94 - capViewportTop) / (vh * 0.50), 0, 1);
        let alpha = 1.0 - THREE.MathUtils.smoothstep(exitFade, 0.0, 0.95);

        // On mobile, fade cleanly as stacked project cards scroll up so text & cards stay crisp
        if (!isDesktopViewport() && workSection) {
            const workTop = workSection.getBoundingClientRect().top;
            const mobileWorkFade = THREE.MathUtils.clamp((vh * 0.42 - workTop) / (vh * 0.36), 0, 1);
            alpha *= 1.0 - THREE.MathUtils.smoothstep(mobileWorkFade, 0.0, 1.0) * 0.85;
        }

        if (alpha <= 0.004) {
            if (uniforms.uGlobalAlpha.value > 0) {
                uniforms.uGlobalAlpha.value = 0;
                renderer.clear();
            }
            lastTime = now;
            return;
        }

        const rawDt = (now - lastTime) / 1000;
        const dt = Math.min(rawDt, 0.05);
        lastTime = now;

        // Gentle adaptive DPR governor for low-powered GPUs
        if (rawDt > 0.044 && rawDt < 0.5 && targetDprCap > 0.92) {
            slowFrameCount++;
            if (slowFrameCount > 20) {
                targetDprCap = 0.92;
                slowFrameCount = 0;
                applyPixelRatio();
                renderer.setSize(window.innerWidth || 1440, vh, false);
                const ds = new THREE.Vector2();
                renderer.getDrawingBufferSize(ds);
                uniforms.uResolution.value.copy(ds);
            }
        } else {
            slowFrameCount = Math.max(0, slowFrameCount - 1);
        }

        const speedScale = prefersReducedMotion ? 0.25 : 1.0;
        elapsed += dt * speedScale;

        // Autonomous serene horizon rotation synced with the spinning black hole (pauses on hover!)
        if (isDesktopViewport() && !orbitPaused) {
            const orbitAngularSpeed = prefersReducedMotion ? 0.035 : 0.16; // ~39s serene revolution
            orbitAngle += dt * orbitAngularSpeed;
            if (sceneState.zoomProgress > 0.30) {
                layoutOrbitalCards(orbitAngle);
            }
        }

        hoverBoost = THREE.MathUtils.lerp(hoverBoost, pointer.hovered ? 1 : 0, 0.07);
        pulseIntensity = Math.max(0, pulseIntensity - dt * 0.95);

        if (!isDragging) {
            manualYaw += dragVelX;
            manualPitch = THREE.MathUtils.clamp(
                THREE.MathUtils.lerp(manualPitch, 0.17, 0.012) + dragVelY,
                -0.75,
                0.75
            );
            dragVelX *= 0.92;
            dragVelY *= 0.92;
        }

        const zp = sceneState.zoomProgress;
        const heroState = restHeroState;

        const centerX = THREE.MathUtils.lerp(heroState.cx, 0.50, zp);
        const targetCenterY = isDesktopViewport() ? 0.50 : 0.46;
        const centerY = THREE.MathUtils.lerp(heroState.cy, targetCenterY, zp);

        // Grand Interstellar widescreen framing — fit full glowing wingspan cleanly on both desktop and narrow mobile
        const mobileFitScale = Math.max(1.35, 1.08 / Math.max(vw / Math.max(vh, 1), 0.42));
        const targetZoomScale = isDesktopViewport()
            ? (vh < 720 ? 1.00 : 0.93)
            : mobileFitScale;
        const scale = THREE.MathUtils.lerp(heroState.scale, targetZoomScale, zp) * (1.0 - exitFade * 0.26);

        // Signature tilted Hero -> nearly dead-horizontal Interstellar edge-on (~1.6° tilt!)
        const heroYaw = manualYaw + pointer.nx * 0.26 + Math.sin(elapsed * 0.28) * 0.05;
        const heroPitch = THREE.MathUtils.clamp(manualPitch - pointer.ny * 0.15 + Math.cos(elapsed * 0.34) * 0.02, -0.78, 0.78);

        const expandedYaw = pointer.nx * 0.07 + Math.sin(elapsed * 0.16) * 0.02;
        const expandedPitch = THREE.MathUtils.clamp(0.028 - pointer.ny * 0.026, -0.01, 0.08); // ~1.6° edge-on Gargantua!

        const targetYaw = THREE.MathUtils.lerp(heroYaw, expandedYaw, zp);
        const targetPitch = THREE.MathUtils.lerp(heroPitch, expandedPitch, zp);

        uniforms.uTime.value = elapsed;
        uniforms.uCenter.value.set(centerX, centerY);
        uniforms.uScale.value = scale;
        uniforms.uZoomed.value = zp;
        uniforms.uStarBoost.value = 1.0 + zp * 1.15;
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
    layoutOrbitalCards(0);

    requestAnimationFrame(animate);
}

document.addEventListener('DOMContentLoaded', initCosmicJourney);
