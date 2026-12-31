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

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;
            e.preventDefault();
            lenis.scrollTo(targetEl, { offset: -80 });
        });
    });

    return lenis;
}

function initScrollReveals() {
    if (prefersReducedMotion()) return;

    const heroItems = document.querySelectorAll('[data-reveal="hero"]');
    if (heroItems.length) {
        gsap.fromTo(
            heroItems,
            { y: 18, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.65,
                stagger: 0.07,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
            }
        );
    }

    const observeReveal = (elements, onEnter) => {
        if (!elements.length || !('IntersectionObserver' in window)) return;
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
            gsap.set(el, { opacity: 0, y: 20 });
            io.observe(el);
        });
    };

    observeReveal(document.querySelectorAll('[data-reveal="up"]'), (el) => {
        gsap.to(el, {
            y: 0,
            opacity: 1,
            duration: 0.58,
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
                        duration: 0.5,
                        stagger: 0.07,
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
            gsap.set(items, { opacity: 0, y: 20 });
            ioStagger.observe(container);
        });
    }

    observeReveal(document.querySelectorAll('[data-reveal="media"]'), (el) => {
        gsap.fromTo(
            el,
            { opacity: 0.35, y: 20 },
            {
                opacity: 1,
                y: 0,
                duration: 0.65,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
            }
        );
    });

    if (window.innerWidth >= 768) {
        document.querySelectorAll('[data-parallax-col]').forEach((col) => {
            gsap.fromTo(
                col,
                { y: 24 },
                {
                    y: -10,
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

    document.querySelectorAll('[data-bar-grow]').forEach((bar) => {
        const axis = bar.dataset.barGrow === 'height' ? 'scaleY' : 'scaleX';
        gsap.from(bar, {
            [axis]: 0,
            transformOrigin: axis === 'scaleY' ? 'bottom center' : 'left center',
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: bar,
                start: 'top 90%',
                once: true,
            },
        });
    });

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

function initServicesSplitShowcase() {
    const items = Array.from(document.querySelectorAll('[data-service-item]'));
    const medias = Array.from(document.querySelectorAll('[data-service-media]'));
    if (!items.length || !medias.length) return;

    const activate = (idx) => {
        items.forEach((item, i) => {
            const active = i === idx;
            item.dataset.active = active ? 'true' : 'false';
            item.classList.toggle('border-[#2563EB]', active);
            item.classList.toggle('border-transparent', !active);

            const title = item.querySelector('h3');
            const desc = item.querySelector('p');
            const arrow = item.querySelector('.service-row-arrow');
            const actions = item.querySelector('[data-service-actions]');

            if (title) {
                title.classList.toggle('text-[#0F172A]', active);
                title.classList.toggle('text-slate-600', !active);
            }
            if (desc) {
                desc.classList.toggle('text-[#475569]', active);
                desc.classList.toggle('text-slate-500', !active);
            }
            if (arrow) {
                arrow.classList.toggle('text-[#2563EB]', active);
                arrow.classList.toggle('text-slate-400', !active);
            }
            if (actions) actions.classList.toggle('hidden', !active);
        });

        medias.forEach((img, i) => {
            const active = i === idx;
            img.classList.toggle('opacity-100', active);
            img.classList.toggle('scale-100', active);
            img.classList.toggle('opacity-0', !active);
            img.classList.toggle('scale-105', !active);
        });
    };

    items.forEach((item, i) => {
        item.addEventListener('click', (e) => {
            if (e.target.closest('a, button')) return;
            activate(i);
        });
        item.addEventListener('mouseenter', () => activate(i));
    });
}

function initHeroWordRotator() {
    const el = document.getElementById('hero-rotating-word');
    if (!el || prefersReducedMotion()) return;

    const words = ['perform', 'convert', 'scale', 'deliver'];
    let idx = 0;

    setInterval(() => {
        idx = (idx + 1) % words.length;
        gsap.to(el, {
            y: -10,
            opacity: 0,
            duration: 0.24,
            ease: 'power2.in',
            onComplete: () => {
                el.textContent = words[idx];
                gsap.fromTo(
                    el,
                    { y: 12, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.34, ease: 'power3.out', clearProps: 'transform,opacity' }
                );
            },
        });
    }, 2600);
}

function initMetricCounters() {
    const counters = document.querySelectorAll('[data-count-to]');
    if (!counters.length) return;

    counters.forEach((el) => {
        const target = parseInt(el.dataset.countTo || '0', 10);
        const prefix = el.dataset.countPrefix || '';
        const suffix = el.dataset.countSuffix || '';
        if (prefersReducedMotion()) {
            el.textContent = `${prefix}${target}${suffix}`;
            return;
        }
        const state = { val: 0 };
        gsap.to(state, {
            val: target,
            duration: 1.1,
            delay: 0.2,
            ease: 'power2.out',
            onUpdate: () => {
                el.textContent = `${prefix}${Math.round(state.val)}${suffix}`;
            },
        });
    });
}

function initNicheShowreel() {
    const video = document.getElementById('showreel-video');
    const frame = document.getElementById('showreel-frame');
    const dialog = document.getElementById('showreel-dialog');
    const dialogVideo = document.getElementById('showreel-dialog-video');
    const closeBtn = document.getElementById('showreel-dialog-close');
    if (!video || !frame) return;

    if (!prefersReducedMotion()) {
        gsap.fromTo(
            frame,
            { scale: 0.96 },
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

    const openDialog = () => {
        if (!dialog || typeof dialog.showModal !== 'function') {
            if (video.paused) video.play().catch(() => {});
            else video.pause();
            return;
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
            tags: 'Web • Data Viz • Laravel',
            metric: '+310% Engagement',
            image: '/images/projects/project-fintech.jpg',
            summary: 'Interactive financial analytics platform engineered with sub-second Eloquent caching, live KPI streaming, and high-contrast visual telemetry.',
            highlights: ['350ms First Paint', 'Role-Gated Telemetry', 'Zero-Layout-Shift Charts'],
        },
        {
            title: 'Aether Cloud Console',
            tags: 'Systems • UI/UX • API',
            metric: '350ms Load Time',
            image: '/images/projects/project-cloud.jpg',
            summary: 'Enterprise multi-region cloud infrastructure console replacing legacy sluggish screens with instant Vite bundling and indexed API queries.',
            highlights: ['2.8s → 0.35s Load', 'REST + Webhook Sync', '99.98% Uptime Target'],
        },
        {
            title: 'Veloce Commerce',
            tags: 'E-Commerce • Checkout • SEO',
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

            toggles.forEach((other) => {
                const otherItem = other.closest('.faq-item');
                const otherPanel = otherItem?.querySelector('[data-faq-panel]');
                const otherIcon = other.querySelector('[data-faq-icon]');
                other.setAttribute('aria-expanded', 'false');
                if (otherPanel) otherPanel.classList.add('hidden');
                if (otherIcon) {
                    otherIcon.classList.remove('rotate-45');
                }
            });

            if (!isExpanded) {
                btn.setAttribute('aria-expanded', 'true');
                panel.classList.remove('hidden');
                if (icon) {
                    icon.classList.add('rotate-45');
                }
            }
        });
    });
}

function initInteractiveTabsAndFilters() {
    const bentoTabs = document.querySelectorAll('[data-bento-tab]');
    const bentoPanels = document.querySelectorAll('[data-bento-panel]');
    if (bentoTabs.length && bentoPanels.length) {
        bentoTabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                const target = tab.dataset.bentoTab;
                bentoTabs.forEach((t) => {
                    t.classList.remove('bg-[#2563EB]', 'text-white', 'border-[#2563EB]');
                    t.classList.add('text-slate-600', 'border-transparent');
                });
                tab.classList.add('bg-[#2563EB]', 'text-white', 'border-[#2563EB]');
                tab.classList.remove('text-slate-600', 'border-transparent');
                bentoPanels.forEach((panel) => {
                    panel.classList.toggle('hidden', panel.dataset.bentoPanel !== target);
                });
            });
        });
    }

    const filterButtons = document.querySelectorAll('[data-filter-btn]');
    const filterItems = document.querySelectorAll('[data-filter-item]');
    if (filterButtons.length && filterItems.length) {
        filterButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const cat = btn.dataset.filterBtn;
                filterButtons.forEach((b) => {
                    b.classList.remove('bg-[#2563EB]', 'text-white', 'border-[#2563EB]');
                    b.classList.add('bg-white', 'text-slate-600', 'border-slate-200');
                });
                btn.classList.add('bg-[#2563EB]', 'text-white', 'border-[#2563EB]');
                btn.classList.remove('bg-white', 'text-slate-600', 'border-slate-200');

                filterItems.forEach((item) => {
                    const tags = (item.dataset.filterTags || '').split(',');
                    const match = cat === 'all' || tags.includes(cat);
                    item.classList.toggle('hidden', !match);
                });
            });
        });
    }

    const pricingToggles = document.querySelectorAll('[data-pricing-mode]');
    const priceValues = document.querySelectorAll('[data-price-build]');
    if (pricingToggles.length && priceValues.length) {
        pricingToggles.forEach((btn) => {
            btn.addEventListener('click', () => {
                const mode = btn.dataset.pricingMode;
                pricingToggles.forEach((b) => {
                    b.classList.remove('bg-[#2563EB]', 'text-white', 'shadow-sm');
                    b.classList.add('text-slate-600');
                });
                btn.classList.add('bg-[#2563EB]', 'text-white', 'shadow-sm');
                btn.classList.remove('text-slate-600');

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
    initHeroWordRotator();
    initMetricCounters();
    initServicesSplitShowcase();
    initNicheShowreel();
    initProjectModal();
    initSmoothScroll();
    initScrollReveals();
    initFaqAccordion();
    initInteractiveTabsAndFilters();
    initMobileNavbar();
    initStickyNavbarState();
    initContactPackagePreselect();
});
