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
                start: 'top 95%',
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
                start: 'top 94%',
                once: true,
            },
        });
    });

    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });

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

    if (prefersReducedMotion()) {
        sections.forEach((sec) => sec.classList.add('is-horizon-lit'));
        return;
    }

    // Activate volumetric blue section blooms & illuminated glass card rims as scroll enters each section
    sections.forEach((sec) => {
        ScrollTrigger.create({
            trigger: sec,
            start: 'top 78%',
            onEnter: () => sec.classList.add('is-horizon-lit'),
            onLeaveBack: () => sec.classList.remove('is-horizon-lit'),
        });
    });
}

function initFaqAccordion() {
    const toggles = document.querySelectorAll('[data-faq-toggle]');
    if (!toggles.length) return;

    toggles.forEach((btn) => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const panel = item?.querySelector('[data-faq-panel]');
            const icon = btn.querySelector('[data-faq-icon]');
            if (!panel) return;

            const isExpanded = btn.getAttribute('aria-expanded') === 'true';

            // Collapse all others for clean single-open rhythm
            toggles.forEach((other) => {
                const otherItem = other.closest('.faq-item');
                const otherPanel = otherItem?.querySelector('[data-faq-panel]');
                const otherIcon = other.querySelector('[data-faq-icon]');
                other.setAttribute('aria-expanded', 'false');
                if (otherPanel) otherPanel.classList.add('hidden');
                if (otherIcon) {
                    otherIcon.classList.remove('rotate-45', 'text-sky-300');
                    otherIcon.classList.add('text-slate-400');
                }
            });

            if (!isExpanded) {
                btn.setAttribute('aria-expanded', 'true');
                panel.classList.remove('hidden');
                if (icon) {
                    icon.classList.add('rotate-45', 'text-sky-300');
                    icon.classList.remove('text-slate-400');
                }
            }
        });
    });
}

function initScopeEstimator() {
    const section = document.getElementById('scope-estimator');
    if (!section) return;

    const typeBtns = section.querySelectorAll('[data-scope-type]');
    const motionBtns = section.querySelectorAll('[data-scope-motion]');
    const addonBtns = section.querySelectorAll('[data-scope-addon]');
    const timelineOut = document.getElementById('scope-timeline-output');
    const listOut = document.getElementById('scope-deliverables-list');
    const applyBtn = document.getElementById('scope-apply-btn');

    let selectedType = { label: 'Brand & Marketing', weeks: 2, service: 'Website Development' };
    let selectedMotion = { label: 'Interactive Scroll', weeks: 1 };
    const selectedAddons = new Map([['Technical SEO', 0.5]]);

    const activeBtnClasses = ['border-sky-400/50', 'bg-sky-500/15', 'text-white'];
    const inactiveBtnClasses = ['border-white/[0.09]', 'bg-white/[0.03]', 'text-slate-300'];

    const setGroupState = (buttons, activeBtn) => {
        buttons.forEach((b) => {
            const isActive = b === activeBtn;
            b.dataset.active = isActive ? 'true' : 'false';
            b.classList.remove(...(isActive ? inactiveBtnClasses : activeBtnClasses));
            b.classList.add(...(isActive ? activeBtnClasses : inactiveBtnClasses));
        });
    };

    // Initialize default active flags cleanly
    if (typeBtns[0]) setGroupState(typeBtns, typeBtns[0]);
    if (motionBtns[1]) setGroupState(motionBtns, motionBtns[1]);
    addonBtns.forEach((b) => {
        b.dataset.active = selectedAddons.has(b.dataset.scopeAddon) ? 'true' : 'false';
    });

    const render = () => {
        let addonWeeks = 0;
        selectedAddons.forEach((w) => { addonWeeks += w; });
        const minWeeks = Math.max(2, Math.round(selectedType.weeks + selectedMotion.weeks + addonWeeks));
        const maxWeeks = minWeeks + 1;

        if (timelineOut) {
            timelineOut.textContent = `${minWeeks}–${maxWeeks} Weeks`;
        }

        if (listOut) {
            const items = [
                `${selectedType.label} Tailwind v4 + Laravel architecture`,
                `${selectedMotion.label} UI & transitions`,
                ...Array.from(selectedAddons.keys()),
            ];
            listOut.innerHTML = items
                .map((txt) => `<li class="flex items-center gap-2"><span class="text-emerald-400">&#10003;</span><span>${txt}</span></li>`)
                .join('');
        }
    };

    typeBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            setGroupState(typeBtns, btn);
            selectedType = {
                label: btn.textContent.trim(),
                weeks: parseFloat(btn.dataset.weeks || '2'),
                service: btn.dataset.service || 'Website Development',
            };
            render();
        });
    });

    motionBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            setGroupState(motionBtns, btn);
            selectedMotion = {
                label: btn.textContent.trim(),
                weeks: parseFloat(btn.dataset.extraWeeks || '0'),
            };
            render();
        });
    });

    addonBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const name = btn.dataset.scopeAddon;
            const w = parseFloat(btn.dataset.addonWeeks || '0.5');
            if (selectedAddons.has(name)) {
                selectedAddons.delete(name);
                btn.dataset.active = 'false';
                btn.classList.remove('border-sky-400/50', 'bg-sky-500/15', 'text-white');
                btn.classList.add('border-white/[0.10]', 'bg-white/[0.03]', 'text-slate-300');
                btn.textContent = `+ ${name}`;
            } else {
                selectedAddons.set(name, w);
                btn.dataset.active = 'true';
                btn.classList.add('border-sky-400/50', 'bg-sky-500/15', 'text-white');
                btn.classList.remove('border-white/[0.10]', 'bg-white/[0.03]', 'text-slate-300');
                btn.innerHTML = `&#10003; ${name}`;
            }
            render();
        });
    });

    if (applyBtn) {
        applyBtn.addEventListener('click', () => {
            const select = document.getElementById('service_select');
            const message = document.getElementById('message');
            const enquiry = document.getElementById('quick-enquiry');
            if (select) select.value = selectedType.service;
            if (message) {
                const addons = selectedAddons.size ? Array.from(selectedAddons.keys()).join(', ') : 'Core setup';
                const tl = timelineOut ? timelineOut.textContent.trim() : '';
                message.value = `Hi, I'm interested in a ${selectedType.label} build (${selectedMotion.label}, modules: ${addons}). Estimated timeline: ${tl}. Please share a quote and roadmap.`;
            }
            if (enquiry) enquiry.scrollIntoView({ behavior: 'smooth' });
        });
    }

    render();
}

function initAdminShowcaseTabs() {
    const section = document.getElementById('admin-showcase');
    if (!section) return;

    const tabs = section.querySelectorAll('[data-admin-tab]');
    const panels = section.querySelectorAll('[data-admin-panel]');
    const viewport = document.getElementById('admin-scale-viewport');
    const canvas = document.getElementById('admin-scale-canvas');
    if (!tabs.length || !panels.length) return;

    const updateAdminScale = () => {
        if (!viewport || !canvas) return;
        if (window.innerWidth >= 768) {
            canvas.style.transform = '';
            viewport.style.height = '';
            return;
        }
        const availW = viewport.clientWidth;
        const baseW = 820;
        const scale = Math.min(1, availW / baseW);
        canvas.style.transform = `scale(${scale})`;
        viewport.style.height = `${Math.ceil(canvas.offsetHeight * scale)}px`;
    };

    tabs.forEach((btn) => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.adminTab;
            tabs.forEach((t) => {
                const active = t === btn;
                t.dataset.active = active ? 'true' : 'false';
                t.classList.toggle('border-sky-400/50', active);
                t.classList.toggle('bg-sky-500/15', active);
                t.classList.toggle('text-white', active);
                t.classList.toggle('border-white/[0.09]', !active);
                t.classList.toggle('bg-white/[0.03]', !active);
                t.classList.toggle('text-slate-400', !active);
            });

            panels.forEach((panel) => {
                panel.classList.toggle('hidden', panel.dataset.adminPanel !== target);
            });

            updateAdminScale();
            ScrollTrigger.refresh();
        });
    });

    window.addEventListener('resize', updateAdminScale, { passive: true });
    updateAdminScale();
}

function initSpatialStardust() {
    const canvas = document.getElementById('spatial-stardust');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars = [];

    const buildStars = () => {
        const count = width < 768 ? 65 : 120;
        stars = Array.from({ length: count }, (_, i) => ({
            x: Math.random() * width,
            y: Math.random() * height,
            r: 0.55 + Math.random() * 1.05,
            baseAlpha: 0.10 + Math.random() * 0.28,
            phase: Math.random() * Math.PI * 2,
            speed: 0.4 + Math.random() * 1.1,
            vx: (Math.random() - 0.5) * 0.045,
            vy: -0.02 - Math.random() * 0.05,
            tint: i % 4 === 0 ? '125, 211, 252' : i % 7 === 0 ? '56, 189, 248' : '226, 232, 240',
        }));
    };

    const resize = () => {
        width = window.innerWidth || 1440;
        height = window.innerHeight || 900;
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        buildStars();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let t = 0;
    const drawFrame = () => {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < stars.length; i++) {
            const s = stars[i];
            if (!reduced) {
                s.x += s.vx;
                s.y += s.vy;
                if (s.y < -4) s.y = height + 4;
                if (s.x < -4) s.x = width + 4;
                if (s.x > width + 4) s.x = -4;
            }
            const twinkle = reduced ? 1 : (0.65 + 0.35 * Math.sin(t * s.speed + s.phase));
            ctx.fillStyle = `rgba(${s.tint}, ${(s.baseAlpha * twinkle).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
        }
    };

    if (reduced) {
        drawFrame();
        return;
    }

    let rafId = 0;
    const loop = () => {
        rafId = requestAnimationFrame(loop);
        if (document.hidden) return;
        t += 0.016;
        drawFrame();
    };
    rafId = requestAnimationFrame(loop);
}

document.addEventListener('DOMContentLoaded', () => {
    initSpatialStardust();
    initSmoothScroll();
    initGlassSpotlights();
    initScrollReveals();
    initHorizonLightFlow();
    initFaqAccordion();
    initScopeEstimator();
    initAdminShowcaseTabs();
    initProjectCursorPill();
    initInteractiveTabsAndFilters();
    initMobileNavbar();
    initStickyNavbarState();
    initContactPackagePreselect();
});
