import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initSmoothScroll() {
    if (prefersReducedMotion()) return null;

    const lenis = new Lenis({
        lerp: 0.068,
        smoothWheel: true,
        wheelMultiplier: 0.85,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Smooth anchor navigation
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;
            if (targetId === '#work' && window.innerWidth >= 768 && document.getElementById('work-pin-stage')) return;
            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;
            e.preventDefault();
            lenis.scrollTo(targetEl, { offset: -96 });
        });
    });

    return lenis;
}

function initGlassSpotlights() {
    const cards = document.querySelectorAll('.glass-spotlight');
    if (!cards.length) return;

    cards.forEach((card) => {
        card.addEventListener('pointermove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--mouse-x', `${x.toFixed(2)}%`);
            card.style.setProperty('--mouse-y', `${y.toFixed(2)}%`);
        });
    });
}

function initScrollReveals() {
    if (prefersReducedMotion()) return;

    // Hero above-the-fold stagger
    const heroItems = document.querySelectorAll('[data-reveal="hero"]');
    if (heroItems.length) {
        gsap.from(heroItems, {
            y: 22,
            opacity: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
        });
    }

    // Individual scroll fade-ups
    document.querySelectorAll('[data-reveal="up"]').forEach((el) => {
        gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
            },
        });
    });

    // Staggered group containers
    document.querySelectorAll('[data-reveal="stagger"]').forEach((container) => {
        const items = container.querySelectorAll('[data-reveal-item]');
        if (!items.length) return;
        gsap.from(items, {
            y: 24,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: container,
                start: 'top 86%',
                once: true,
            },
        });
    });

    // Lusion-style subtle column drift on Featured Work
    if (window.innerWidth >= 768) {
        document.querySelectorAll('[data-parallax-col]').forEach((col) => {
            gsap.fromTo(
                col,
                { y: 36 },
                {
                    y: -12,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: col,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 0.7,
                    },
                }
            );
        });
    }

    // Case Study animated metric bars
    document.querySelectorAll('[data-bar-grow]').forEach((bar) => {
        const axis = bar.dataset.barGrow === 'height' ? 'scaleY' : 'scaleX';
        gsap.from(bar, {
            [axis]: 0,
            transformOrigin: axis === 'scaleY' ? 'bottom center' : 'left center',
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: bar,
                start: 'top 90%',
                once: true,
            },
        });
    });

    // About vertical timeline scrub line
    const timelineLine = document.querySelector('[data-timeline-progress]');
    if (timelineLine) {
        gsap.fromTo(
            timelineLine,
            { scaleY: 0 },
            {
                scaleY: 1,
                transformOrigin: 'top center',
                ease: 'none',
                scrollTrigger: {
                    trigger: timelineLine.parentElement,
                    start: 'top 75%',
                    end: 'bottom 70%',
                    scrub: 0.5,
                },
            }
        );
    }
}

function initProjectCursorPill() {
    const pill = document.getElementById('project-cursor-pill');
    const cards = document.querySelectorAll('.project-card');
    if (!pill || !cards.length || !window.matchMedia('(pointer: fine)').matches) return;

    const moveX = gsap.quickTo(pill, 'x', { duration: 0.25, ease: 'power3.out' });
    const moveY = gsap.quickTo(pill, 'y', { duration: 0.25, ease: 'power3.out' });

    cards.forEach((card) => {
        card.addEventListener('pointerenter', () => {
            const label = card.dataset.cursorLabel || 'VIEW CASE';
            const labelEl = pill.querySelector('span');
            if (labelEl) labelEl.textContent = label;
            pill.classList.remove('opacity-0', 'scale-90');
            pill.classList.add('opacity-100', 'scale-100');
        });

        card.addEventListener('pointermove', (e) => {
            moveX(e.clientX + 16);
            moveY(e.clientY - 18);
        });

        card.addEventListener('pointerleave', () => {
            pill.classList.add('opacity-0', 'scale-90');
            pill.classList.remove('opacity-100', 'scale-100');
        });
    });
}

function initInteractiveTabsAndFilters() {
    // Bento Code/Telemetry Tabs
    const bentoTabs = document.querySelectorAll('[data-bento-tab]');
    const bentoPanels = document.querySelectorAll('[data-bento-panel]');
    if (bentoTabs.length && bentoPanels.length) {
        bentoTabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                const target = tab.dataset.bentoTab;
                bentoTabs.forEach((t) => {
                    t.classList.remove('bg-white/10', 'text-white', 'border-white/20');
                    t.classList.add('text-slate-400', 'border-transparent');
                });
                tab.classList.add('bg-white/10', 'text-white', 'border-white/20');
                tab.classList.remove('text-slate-400', 'border-transparent');

                bentoPanels.forEach((panel) => {
                    panel.classList.toggle('hidden', panel.dataset.bentoPanel !== target);
                });
            });
        });
    }

    // Filter pills (Blog & Case Studies)
    const filterButtons = document.querySelectorAll('[data-filter-btn]');
    const filterItems = document.querySelectorAll('[data-filter-item]');
    if (filterButtons.length && filterItems.length) {
        filterButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const cat = btn.dataset.filterBtn;
                filterButtons.forEach((b) => {
                    b.classList.remove('bg-white', 'text-black', 'border-white');
                    b.classList.add('bg-white/[0.03]', 'text-slate-300', 'border-white/10');
                });
                btn.classList.add('bg-white', 'text-black', 'border-white');
                btn.classList.remove('bg-white/[0.03]', 'text-slate-300', 'border-white/10');

                filterItems.forEach((item) => {
                    const tags = (item.dataset.filterTags || '').split(',');
                    const match = cat === 'all' || tags.includes(cat);
                    item.classList.toggle('hidden', !match);
                });
            });
        });
    }

    // Solutions Pricing mode toggle (One-Time Build vs Managed Retainer)
    const pricingToggles = document.querySelectorAll('[data-pricing-mode]');
    const priceValues = document.querySelectorAll('[data-price-build]');
    if (pricingToggles.length && priceValues.length) {
        pricingToggles.forEach((btn) => {
            btn.addEventListener('click', () => {
                const mode = btn.dataset.pricingMode;
                pricingToggles.forEach((b) => {
                    b.classList.remove('bg-white/10', 'text-white', 'shadow-sm');
                    b.classList.add('text-slate-400');
                });
                btn.classList.add('bg-white/10', 'text-white', 'shadow-sm');
                btn.classList.remove('text-slate-400');

                priceValues.forEach((el) => {
                    const priceEl = el.querySelector('[data-price-amount]');
                    const unitEl = el.querySelector('[data-price-unit]');
                    if (mode === 'retainer') {
                        if (priceEl) priceEl.textContent = el.dataset.priceRetainer || '';
                        if (unitEl) unitEl.textContent = el.dataset.unitRetainer || '/ month';
                    } else {
                        if (priceEl) priceEl.textContent = el.dataset.priceBuild || '';
                        if (unitEl) unitEl.textContent = el.dataset.unitBuild || 'one-time build';
                    }
                });
            });
        });
    }
}

function initMobileNavbar() {
    const toggle = document.getElementById('mobile-nav-toggle');
    const drawer = document.getElementById('mobile-nav-drawer');
    if (!toggle || !drawer) return;

    toggle.addEventListener('click', () => {
        const isHidden = drawer.classList.contains('hidden');
        drawer.classList.toggle('hidden', !isHidden);
        toggle.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
    });
}

function initStickyNavbarState() {
    const nav = document.getElementById('main-navbar');
    if (!nav) return;

    const onScroll = () => {
        if (window.scrollY > 24) {
            nav.classList.add('bg-black/85', 'border-white/10', 'shadow-[0_12px_36px_rgba(0,0,0,0.65)]');
            nav.classList.remove('bg-black/50', 'border-white/[0.06]');
        } else {
            nav.classList.remove('bg-black/85', 'border-white/10', 'shadow-[0_12px_36px_rgba(0,0,0,0.65)]');
            nav.classList.add('bg-black/50', 'border-white/[0.06]');
        }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

function initContactPackagePreselect() {
    const params = new URLSearchParams(window.location.search);
    const pkg = params.get('package');
    const select = document.getElementById('pipeline');
    if (!pkg || !select) return;

    const map = {
        infographic: 'frontend',
        ecommerce: 'backend',
        custom: 'fullstack',
    };
    if (map[pkg]) {
        select.value = map[pkg];
    }
}

function initHorizonLightFlow() {
    const wrap = document.getElementById('horizon-flow-wrap');
    if (!wrap) return;

    const sections = wrap.querySelectorAll('.horizon-section');
    const conduitFill = document.getElementById('horizon-conduit-fill');
    const comet = document.getElementById('horizon-comet');

    if (prefersReducedMotion()) {
        sections.forEach((sec) => sec.classList.add('is-horizon-lit'));
        return;
    }

    // 1. Scroll-scrubbed vertical horizon conduit beam + traveling comet head
    if (conduitFill) {
        gsap.fromTo(
            conduitFill,
            { scaleY: 0 },
            {
                scaleY: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: wrap,
                    start: 'top 72%',
                    end: 'bottom 82%',
                    scrub: 0.45,
                    onUpdate: (self) => {
                        if (!comet) return;
                        const h = wrap.offsetHeight || 1;
                        const p = self.progress;
                        comet.style.transform = `translate(-50%, ${Math.round(p * h) - 54}px)`;
                        comet.style.opacity = p > 0.015 && p < 0.985 ? '1' : '0';
                    },
                },
            }
        );
    }

    // 2. Center-lit horizon dividers expand left/right + glass cards receive top-lit blue specular rim
    sections.forEach((sec) => {
        const dividerGlow = sec.querySelector('.horizon-divider-glow');
        if (dividerGlow) {
            gsap.fromTo(
                dividerGlow,
                { scaleX: 0, opacity: 0.25 },
                {
                    scaleX: 1,
                    opacity: 1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: sec,
                        start: 'top 80%',
                        end: 'top 42%',
                        scrub: 0.55,
                    },
                }
            );
        }

        ScrollTrigger.create({
            trigger: sec,
            start: 'top 76%',
            onEnter: () => sec.classList.add('is-horizon-lit'),
            onLeaveBack: () => sec.classList.remove('is-horizon-lit'),
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initSmoothScroll();
    initGlassSpotlights();
    initScrollReveals();
    initHorizonLightFlow();
    initProjectCursorPill();
    initInteractiveTabsAndFilters();
    initMobileNavbar();
    initStickyNavbarState();
    initContactPackagePreselect();
});
