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
    // Hero above-the-fold stagger (always runs cleanly)
    const heroItems = document.querySelectorAll('[data-reveal="hero"]');
    if (heroItems.length) {
        gsap.fromTo(
            heroItems,
            { y: 20, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.7,
                stagger: 0.08,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
            }
        );
    }

    // Rock-solid IntersectionObserver reveals (never gets stuck at opacity: 0)
    const observeReveal = (elements, onEnter) => {
        if (!elements.length) return;
        if (!('IntersectionObserver' in window)) return;
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    io.unobserve(entry.target);
                    onEnter(entry.target);
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
        );
        elements.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.92) return;
            gsap.set(el, { opacity: 0, y: 24 });
            io.observe(el);
        });
    };

    observeReveal(document.querySelectorAll('[data-reveal="up"]'), (el) => {
        gsap.to(el, {
            y: 0,
            opacity: 1,
            duration: 0.62,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
        });
    });

    const staggerContainers = document.querySelectorAll('[data-reveal="stagger"]');
    if (staggerContainers.length && 'IntersectionObserver' in window) {
        const ioStagger = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    ioStagger.unobserve(entry.target);
                    const items = entry.target.querySelectorAll('[data-reveal-item]');
                    gsap.to(items, {
                        y: 0,
                        opacity: 1,
                        duration: 0.55,
                        stagger: 0.08,
                        ease: 'power3.out',
                        clearProps: 'transform,opacity',
                    });
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
        );
        staggerContainers.forEach((container) => {
            const rect = container.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.92) return;
            const items = container.querySelectorAll('[data-reveal-item]');
            if (!items.length) return;
            gsap.set(items, { opacity: 0, y: 24 });
            ioStagger.observe(container);
        });
    }

    observeReveal(document.querySelectorAll('[data-reveal="media"]'), (el) => {
        gsap.fromTo(
            el,
            { clipPath: 'inset(0 0 12% 0)', opacity: 0.35, y: 24 },
            {
                clipPath: 'inset(0 0 0% 0)',
                opacity: 1,
                y: 0,
                duration: 0.72,
                ease: 'power3.out',
                clearProps: 'clipPath,transform,opacity',
            }
        );
    });

    // Scroll-linked subtle horizontal drift on Industries showcase
    const indRail = document.getElementById('industries-scroll-rail');
    if (indRail) {
        gsap.fromTo(
            indRail,
            { x: -32 },
            {
                x: 32,
                ease: 'none',
                scrollTrigger: {
                    trigger: indRail,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.6,
                },
            }
        );
    }

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
    if ('ResizeObserver' in window) {
        let rafId = null;
        new ResizeObserver(() => {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
        }).observe(document.body);
    }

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
            nav.classList.add('shadow-sm', 'shadow-slate-900/5', 'border-slate-200', 'bg-white');
            nav.classList.remove('border-slate-200/90', 'bg-white/95');
        } else {
            nav.classList.remove('shadow-sm', 'shadow-slate-900/5', 'border-slate-200', 'bg-white');
            nav.classList.add('border-slate-200/90', 'bg-white/95');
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
    const listOut = document.getElementById('scope-deliverables-output') || document.getElementById('scope-deliverables-list');
    const applyBtn = document.getElementById('apply-scope-btn') || document.getElementById('scope-apply-btn');

    let selectedType = { label: 'Brand & Marketing', weeks: 2, service: 'Website Development' };
    let selectedMotion = { label: 'Interactive UI', weeks: 1 };
    const selectedAddons = new Map([['Technical SEO', 0.5]]);

    const activeBtnClasses = ['border-[#2563EB]', 'bg-[#2563EB]', 'text-white'];
    const inactiveBtnClasses = ['border-slate-200', 'bg-slate-50', 'text-slate-700'];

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
                `${selectedMotion.label} components & transitions`,
                ...Array.from(selectedAddons.keys()),
            ];
            listOut.innerHTML = items
                .map((txt) => `<li class="flex items-center gap-2"><span class="text-[#2563EB] font-bold">&#10003;</span><span>${txt}</span></li>`)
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
                btn.classList.remove(...activeBtnClasses);
                btn.classList.add(...inactiveBtnClasses);
                btn.textContent = `+ ${name}`;
            } else {
                selectedAddons.set(name, w);
                btn.dataset.active = 'true';
                btn.classList.add(...activeBtnClasses);
                btn.classList.remove(...inactiveBtnClasses);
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
                t.classList.toggle('border-[#2563EB]', active);
                t.classList.toggle('bg-[#2563EB]', active);
                t.classList.toggle('text-white', active);
                t.classList.toggle('border-slate-200', !active);
                t.classList.toggle('bg-slate-100', !active);
                t.classList.toggle('text-slate-600', !active);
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

function initNicheShowreel() {
    const video = document.getElementById('showreel-video');
    const frame = document.getElementById('showreel-frame');
    const cursor = document.getElementById('showreel-cursor');
    const dialog = document.getElementById('showreel-dialog');
    const dialogVideo = document.getElementById('showreel-dialog-video');
    const closeBtn = document.getElementById('showreel-dialog-close');
    if (!video || !frame) return;

    // Gentle Baunfire-style scroll-driven scale-in for cinema presence
    if (!prefersReducedMotion()) {
        gsap.fromTo(
            frame,
            { scale: 0.94 },
            {
                scale: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: frame,
                    start: 'top 95%',
                    end: 'center 55%',
                    scrub: 0.5,
                },
            }
        );
        video.play().catch(() => {});
    } else {
        video.pause();
    }

    // Magnetic cursor-following bubble (desktop fine pointers only)
    if (cursor && window.matchMedia('(pointer: fine)').matches) {
        if (cursor.parentElement !== document.body) {
            document.body.appendChild(cursor);
        }
        const moveX = gsap.quickTo(cursor, 'x', { duration: 0.18, ease: 'power3.out' });
        const moveY = gsap.quickTo(cursor, 'y', { duration: 0.18, ease: 'power3.out' });

        frame.addEventListener('pointerenter', () => {
            cursor.classList.remove('opacity-0', 'scale-75');
            cursor.classList.add('opacity-100', 'scale-100');
        });
        frame.addEventListener('pointermove', (e) => {
            moveX(e.clientX);
            moveY(e.clientY);
        });
        frame.addEventListener('pointerleave', () => {
            cursor.classList.add('opacity-0', 'scale-75');
            cursor.classList.remove('opacity-100', 'scale-100');
        });
    }

    // Click to expand into fullscreen lightbox dialog
    const openDialog = () => {
        if (!dialog || typeof dialog.showModal !== 'function') {
            if (video.paused) video.play().catch(() => {});
            else video.pause();
            return;
        }
        if (cursor) {
            cursor.classList.add('opacity-0', 'scale-75');
            cursor.classList.remove('opacity-100', 'scale-100');
        }
        video.pause();
        dialog.showModal();
        if (dialogVideo) {
            dialogVideo.currentTime = video.currentTime || 0;
            dialogVideo.play().catch(() => {});
        }
    };

    const closeDialog = () => {
        if (!dialog) return;
        if (dialogVideo) {
            video.currentTime = dialogVideo.currentTime || 0;
            dialogVideo.pause();
        }
        if (dialog.open) dialog.close();
        if (!prefersReducedMotion()) {
            video.play().catch(() => {});
        }
    };

    frame.addEventListener('click', openDialog);
    frame.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openDialog();
        }
    });
    if (closeBtn) closeBtn.addEventListener('click', closeDialog);
    if (dialog) {
        dialog.addEventListener('click', (e) => {
            if (e.target === dialog) closeDialog();
        });
        dialog.addEventListener('cancel', (e) => {
            e.preventDefault();
            closeDialog();
        });
    }
}

function initProjectModal() {
    const modal = document.getElementById('project-expand-modal');
    if (!modal) return;
    if (modal.parentElement !== document.body) {
        document.body.appendChild(modal);
    }

    const cards = Array.from(document.querySelectorAll('[data-orbit-card]'));
    const backdrop = document.getElementById('project-modal-backdrop');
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

    const projects = [
        {
            title: 'PulseFin Analytics',
            tags: 'Web • Data Viz • Laravel • Motion',
            metric: '+310% Engagement',
            image: '/images/projects/project-fintech.jpg',
            summary: 'Interactive financial analytics platform engineered with sub-second Eloquent caching, live KPI streaming, and high-contrast visual telemetry.',
            highlights: ['350ms First Paint', 'Role-Gated Telemetry', 'Zero-Layout-Shift Charts'],
        },
        {
            title: 'Aether Cloud Console',
            tags: 'Systems • UI/UX • Architecture • API',
            metric: '350ms Load Time',
            image: '/images/projects/project-cloud.jpg',
            summary: 'Enterprise multi-region cloud infrastructure console replacing legacy sluggish screens with instant Vite bundling and indexed API queries.',
            highlights: ['2.8s → 0.35s Load', 'REST + Webhook Sync', '99.98% Uptime Target'],
        },
        {
            title: 'Veloce Commerce',
            tags: 'E-Commerce • Checkout • Speed • SEO',
            metric: '4.8% Checkout Rate',
            image: '/images/projects/project-commerce.jpg',
            summary: 'Conversion-focused D2C storefront featuring a streamlined one-page checkout, Stripe/Razorpay integration, and live inventory controls.',
            highlights: ['1.2% → 4.8% Checkout', 'One-Page Payment Flow', 'Mobile-First Catalog'],
        },
        {
            title: 'Nexus AI Ops',
            tags: 'Automation • Pipeline • Full-Stack',
            metric: '-64% Manual Ops',
            image: '/images/projects/project-ai-ops.jpg',
            summary: 'Automated lead triage and operations workspace integrating OpenAI workflows, queued Laravel workers, and custom operator dashboards.',
            highlights: ['Automated Lead Triage', 'Queued Worker Pipeline', 'Audit-Ready RBAC'],
        },
    ];

    let currentIdx = -1;

    const renderModal = (idx) => {
        currentIdx = (idx + projects.length) % projects.length;
        const p = projects[currentIdx];
        if (modalImage) modalImage.src = p.image;
        if (modalIndex) modalIndex.textContent = `0${currentIdx + 1} / 0${projects.length}`;
        if (modalMetric) modalMetric.textContent = p.metric;
        if (modalTags) modalTags.textContent = p.tags;
        if (modalTitle) modalTitle.textContent = p.title;
        if (modalSummary) modalSummary.textContent = p.summary;
        if (modalHighlights) {
            modalHighlights.innerHTML = p.highlights
                .map((h) => `<div class="px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700">${h}</div>`)
                .join('');
        }
        modal.classList.remove('hidden');
        modal.setAttribute('aria-hidden', 'false');
    };

    const closeModal = () => {
        modal.classList.add('hidden');
        modal.setAttribute('aria-hidden', 'true');
        currentIdx = -1;
    };

    cards.forEach((card, idx) => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
            renderModal(idx);
        });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (backdrop) backdrop.addEventListener('click', closeModal);
    if (modalPrev) modalPrev.addEventListener('click', () => renderModal(currentIdx - 1));
    if (modalNext) modalNext.addEventListener('click', () => renderModal(currentIdx + 1));

    document.addEventListener('keydown', (e) => {
        if (currentIdx === -1) return;
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') renderModal(currentIdx - 1);
        if (e.key === 'ArrowRight') renderModal(currentIdx + 1);
    });
}

function initWorkColorInfusion() {
    const work = document.getElementById('work');
    const glow = document.getElementById('work-infused-glow');
    if (!work) return;

    const setInfused = (active) => {
        work.classList.toggle('is-dark-infused', active);
        if (glow) {
            glow.classList.toggle('opacity-100', active);
            glow.classList.toggle('opacity-0', !active);
        }
    };

    const checkInView = () => {
        const rect = work.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const active = rect.top < vh * 0.72 && rect.bottom > vh * 0.25;
        setInfused(active);
    };

    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(
            () => checkInView(),
            { threshold: [0, 0.15, 0.35, 0.6] }
        );
        io.observe(work);
    }
    window.addEventListener('scroll', checkInView, { passive: true });
    checkInView();
}

function initHeroTypewriter() {
    const el = document.getElementById('hero-typed-word');
    if (!el) return;

    const words = ['convert', 'scale', 'perform', 'explain'];
    let wordIdx = 0;
    let charIdx = words[0].length;
    let deleting = false;

    const tick = () => {
        const current = words[wordIdx];
        if (!deleting) {
            if (charIdx < current.length) {
                charIdx += 1;
                el.textContent = current.slice(0, charIdx);
                setTimeout(tick, 65);
            } else {
                deleting = true;
                setTimeout(tick, 1800);
            }
        } else {
            if (charIdx > 0) {
                charIdx -= 1;
                el.textContent = charIdx === 0 ? '\u200B' : current.slice(0, charIdx);
                setTimeout(tick, 38);
            } else {
                deleting = false;
                wordIdx = (wordIdx + 1) % words.length;
                setTimeout(tick, 180);
            }
        }
    };

    setTimeout(() => {
        deleting = true;
        tick();
    }, 900);
}

function initServicesSplitShowcase() {
    const items = Array.from(document.querySelectorAll('[data-service-item]'));
    const medias = Array.from(document.querySelectorAll('[data-service-media]'));
    const descEl = document.getElementById('service-detail-desc');
    const tagsEl = document.getElementById('service-detail-tags');
    const linkEl = document.getElementById('service-detail-link');
    const quoteEl = document.getElementById('service-detail-quote');
    if (!items.length || !medias.length) return;

    const servicesData = [
        {
            desc: 'Custom high-speed websites built with Laravel, Tailwind v4, and clean SEO structure that convert organic and paid traffic into qualified leads.',
            tags: ['Sub-400ms Paint', 'Technical SEO', 'Responsive Motion'],
            href: '/services/website-development',
            service: 'Website Development',
        },
        {
            desc: 'Conversion-tuned online stores featuring single-page checkouts, Stripe/Razorpay gateways, variant swatches, and real-time SKU inventory management.',
            tags: ['1-Page Checkout', 'Inventory Sync', 'Multi-Currency'],
            href: '/services/ecommerce-development',
            service: 'E-Commerce Website Development',
        },
        {
            desc: 'Bespoke SaaS dashboards, role-gated operator consoles, multi-tenant workflows, and indexed REST/webhook integrations engineered for scale.',
            tags: ['RBAC Portals', 'Live Telemetry', 'Scalable APIs'],
            href: '/services/custom-web-apps',
            service: 'Custom Software / Web App',
        },
        {
            desc: 'High-craft design systems, kinetic typography, micro-interactions, and smooth scroll storytelling that elevate brand authority.',
            tags: ['Design Systems', 'GSAP Motion', 'Mobile-First UI'],
            href: '/services/ui-ux-design',
            service: 'Website Development',
        },
        {
            desc: 'Core Web Vitals audits, database query tuning, automated backups, security patches, and ongoing care retainers with zero vendor lock-in.',
            tags: ['Speed Audits', 'Automated Backups', '99.9% Uptime SLA'],
            href: '/services/website-maintenance',
            service: 'Website Maintenance',
        },
    ];

    const activate = (idx) => {
        items.forEach((item, i) => {
            const active = i === idx;
            item.dataset.active = active ? 'true' : 'false';
            item.classList.toggle('bg-[#0F172A]', active);
            item.classList.toggle('border-[#0F172A]', active);
            item.classList.toggle('text-white', active);
            item.classList.toggle('shadow-lg', active);
            item.classList.toggle('shadow-slate-900/10', active);

            item.classList.toggle('bg-[#F8FAFC]', !active);
            item.classList.toggle('border-slate-200', !active);
            item.classList.toggle('text-[#0F172A]', !active);

            const sub = item.querySelector('.service-pill-sub');
            const arrow = item.querySelector('.service-pill-arrow');
            if (sub) {
                sub.classList.toggle('text-slate-300', active);
                sub.classList.toggle('text-slate-500', !active);
            }
            if (arrow) {
                arrow.classList.toggle('text-[#60A5FA]', active);
                arrow.classList.toggle('text-slate-400', !active);
            }
        });

        medias.forEach((img, i) => {
            const active = i === idx;
            img.classList.toggle('opacity-100', active);
            img.classList.toggle('scale-100', active);
            img.classList.toggle('opacity-0', !active);
            img.classList.toggle('scale-105', !active);
        });

        const data = servicesData[idx];
        if (!data) return;
        if (descEl) descEl.textContent = data.desc;
        if (tagsEl) {
            tagsEl.innerHTML = data.tags
                .map((t) => `<span class="spring-chip px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200">${t}</span>`)
                .join('');
        }
        if (linkEl) linkEl.setAttribute('href', data.href);
        if (quoteEl) quoteEl.setAttribute('onclick', `selectService('${data.service}')`);
    };

    items.forEach((item, i) => {
        item.addEventListener('click', () => activate(i));
        item.addEventListener('mouseenter', () => activate(i));
    });
}

window.selectService = (serviceName) => {
    const select = document.getElementById('service_select');
    const enquiry = document.getElementById('quick-enquiry');
    if (select && serviceName) {
        select.value = serviceName;
    }
    if (enquiry) {
        enquiry.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initHeroTypewriter();
    initServicesSplitShowcase();
    initWorkColorInfusion();
    initNicheShowreel();
    initProjectModal();
    initSmoothScroll();
    initScrollReveals();
    initFaqAccordion();
    initScopeEstimator();
    initAdminShowcaseTabs();
    initInteractiveTabsAndFilters();
    initMobileNavbar();
    initStickyNavbarState();
    initContactPackagePreselect();
});
