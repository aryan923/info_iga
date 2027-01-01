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
                duration: 0.62,
                stagger: 0.08,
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

        document.querySelectorAll('[data-parallax-banner]').forEach((banner) => {
            gsap.fromTo(
                banner,
                { yPercent: -6 },
                {
                    yPercent: 6,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: banner.parentElement,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 0.6,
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

    const processSpine = document.querySelector('[data-process-progress]');
    if (processSpine) {
        gsap.fromTo(
            processSpine,
            { scaleY: 0 },
            {
                scaleY: 1,
                transformOrigin: 'top center',
                ease: 'none',
                scrollTrigger: {
                    trigger: processSpine.parentElement,
                    start: 'top 72%',
                    end: 'bottom 68%',
                    scrub: 0.4,
                },
            }
        );
    }

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}

function initServicesSplitShowcase() {
    const items = Array.from(document.querySelectorAll('[data-service-item]'));
    const medias = Array.from(document.querySelectorAll('[data-service-media]'));
    const domainEl = document.getElementById('services-preview-domain');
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
            if (active && domainEl && img.dataset.domain) {
                domainEl.textContent = img.dataset.domain;
            }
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

function initCursorGridSpotlight(sectionId, gridGlowId, washId = null, defaultY = 0.42) {
    const section = document.getElementById(sectionId);
    const gridGlow = document.getElementById(gridGlowId);
    const wash = washId ? document.getElementById(washId) : null;
    if (!section || !gridGlow) return;

    let targetX = section.clientWidth * 0.5;
    let targetY = section.clientHeight * defaultY;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = null;

    const updateFrame = () => {
        currentX += (targetX - currentX) * 0.14;
        currentY += (targetY - currentY) * 0.14;
        const posX = `${currentX.toFixed(1)}px`;
        const posY = `${currentY.toFixed(1)}px`;

        gridGlow.style.setProperty('--hx', posX);
        gridGlow.style.setProperty('--hy', posY);
        if (wash) {
            wash.style.setProperty('--hx', posX);
            wash.style.setProperty('--hy', posY);
        }

        if (Math.abs(targetX - currentX) > 0.3 || Math.abs(targetY - currentY) > 0.3) {
            rafId = requestAnimationFrame(updateFrame);
        } else {
            rafId = null;
        }
    };

    if (!prefersReducedMotion() && window.matchMedia('(pointer: fine)').matches) {
        section.addEventListener('pointermove', (e) => {
            const rect = section.getBoundingClientRect();
            targetX = e.clientX - rect.left;
            targetY = e.clientY - rect.top;
            if (!rafId) rafId = requestAnimationFrame(updateFrame);
        });

        section.addEventListener('pointerleave', () => {
            targetX = section.clientWidth * 0.5;
            targetY = section.clientHeight * defaultY;
            if (!rafId) rafId = requestAnimationFrame(updateFrame);
        });
    }
}

function initIndustriesGridSpotlight() {
    const grid = document.getElementById('industries-grid');
    if (!grid || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) return;

    grid.addEventListener('pointermove', (e) => {
        const rect = grid.getBoundingClientRect();
        grid.style.setProperty('--ix', `${(e.clientX - rect.left).toFixed(1)}px`);
        grid.style.setProperty('--iy', `${(e.clientY - rect.top).toFixed(1)}px`);
    });

    grid.addEventListener('pointerleave', () => {
        grid.style.setProperty('--ix', '-400px');
        grid.style.setProperty('--iy', '-400px');
    });
}

function initIndustriesCollageSync() {
    const cards = Array.from(document.querySelectorAll('[data-industry-card]'));
    const tiles = Array.from(document.querySelectorAll('[data-industry-tile]'));
    const collage = document.getElementById('industries-collage');
    if (!cards.length || !tiles.length) return;

    const clearHighlights = () => {
        tiles.forEach((tile) => delete tile.dataset.tileState);
    };

    const highlightKey = (key) => {
        tiles.forEach((tile) => {
            tile.dataset.tileState = tile.dataset.industryTile === key ? 'active' : 'dimmed';
        });
    };

    cards.forEach((card) => {
        const key = card.dataset.industryCard;
        if (!key) return;
        card.addEventListener('pointerenter', () => highlightKey(key));
        card.addEventListener('focus', () => highlightKey(key));
        card.addEventListener('pointerleave', clearHighlights);
        card.addEventListener('blur', clearHighlights);
    });

    if (collage && !prefersReducedMotion() && window.innerWidth >= 1024) {
        const leftTrack = collage.querySelector('[data-collage-track="left"]');
        const rightTrack = collage.querySelector('[data-collage-track="right"]');
        if (leftTrack) {
            gsap.fromTo(
                leftTrack,
                { x: 14 },
                {
                    x: -14,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: collage,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 0.7,
                    },
                }
            );
        }
        if (rightTrack) {
            gsap.fromTo(
                rightTrack,
                { x: -14 },
                {
                    x: 14,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: collage,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 0.7,
                    },
                }
            );
        }
    }
}

function initTestimonialSwitcher() {
    const spotlight = document.getElementById('testimonial-spotlight');
    const items = Array.from(document.querySelectorAll('[data-quote-switch]'));
    if (!spotlight || !items.length) return;

    const spotQuote = spotlight.querySelector('[data-spot-quote]');
    const spotInitials = spotlight.querySelector('[data-spot-initials]');
    const spotName = spotlight.querySelector('[data-spot-name]');
    const spotRole = spotlight.querySelector('[data-spot-role]');
    const spotImg = spotlight.querySelector('[data-spot-project-img]');
    const spotDomain = spotlight.querySelector('[data-spot-project-domain]');
    const spotLabel = spotlight.querySelector('[data-spot-project-label]');

    items.forEach((btn) => {
        btn.addEventListener('click', () => {
            if (!spotQuote || !spotInitials || !spotName || !spotRole) return;
            const prev = {
                quote: spotQuote.textContent,
                initials: spotInitials.textContent,
                name: spotName.textContent,
                role: spotRole.textContent,
                projectImg: spotImg ? spotImg.getAttribute('src') : '',
                projectDomain: spotDomain ? spotDomain.textContent : '',
                projectLabel: spotLabel ? spotLabel.textContent : '',
            };

            const nextQuote = btn.querySelector('[data-item-quote]');
            const nextInitials = btn.querySelector('[data-item-initials]');
            const nextName = btn.querySelector('[data-item-name]');
            const nextRole = btn.querySelector('[data-item-role]');
            if (!nextQuote || !nextInitials || !nextName || !nextRole) return;

            spotQuote.textContent = nextQuote.textContent;
            spotInitials.textContent = nextInitials.textContent;
            spotName.textContent = nextName.textContent;
            spotRole.textContent = nextRole.textContent;

            if (spotImg && btn.dataset.projectImg) {
                spotImg.setAttribute('src', btn.dataset.projectImg);
                spotImg.setAttribute('alt', btn.dataset.projectLabel || nextName.textContent);
            }
            if (spotDomain && btn.dataset.projectDomain) {
                spotDomain.textContent = btn.dataset.projectDomain;
            }
            if (spotLabel && btn.dataset.projectLabel) {
                spotLabel.textContent = btn.dataset.projectLabel;
            }

            nextQuote.textContent = prev.quote;
            nextInitials.textContent = prev.initials;
            nextName.textContent = prev.name;
            nextRole.textContent = prev.role;

            if (prev.projectImg) btn.dataset.projectImg = prev.projectImg;
            if (prev.projectDomain) btn.dataset.projectDomain = prev.projectDomain;
            if (prev.projectLabel) btn.dataset.projectLabel = prev.projectLabel;

            if (!prefersReducedMotion()) {
                gsap.fromTo(spotlight, { opacity: 0.72, y: 6 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'transform,opacity' });
            }
        });
    });
}

function initHeroTypewriter() {
    const el = document.getElementById('hero-typed-word');
    const wrap = document.getElementById('hero-typed-wrap');
    if (!el || el.dataset.typedInit === '1') return;
    el.dataset.typedInit = '1';

    const words = ['perform', 'convert', 'scale', 'stand out'];
    let wordIdx = 0;
    let charIdx = words[0].length;
    let deleting = true;

    const setComplete = (done) => {
        if (wrap) wrap.classList.toggle('is-word-complete', done);
    };

    const tick = () => {
        const current = words[wordIdx];
        if (!deleting) {
            if (charIdx < current.length) {
                charIdx += 1;
                el.textContent = current.slice(0, charIdx);
                if (charIdx === current.length) {
                    setComplete(true);
                    deleting = true;
                    setTimeout(tick, 1800);
                } else {
                    setTimeout(tick, 70);
                }
            }
        } else {
            setComplete(false);
            if (charIdx > 0) {
                charIdx -= 1;
                el.textContent = charIdx === 0 ? '\u200B' : current.slice(0, charIdx);
                setTimeout(tick, 42);
            } else {
                deleting = false;
                wordIdx = (wordIdx + 1) % words.length;
                setTimeout(tick, 180);
            }
        }
    };

    setComplete(true);
    setTimeout(tick, 950);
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
    const modalQuote = document.getElementById('project-modal-quote');

    const projects = [
        {
            title: 'PulseFin Analytics',
            service: 'Custom Software / Web App',
            tags: 'Financial Web Application & Dashboard',
            metric: 'Web Platform',
            image: '/images/projects/project-fintech.jpg',
            summary: 'Interactive financial analytics platform built with clean data caching, live reporting workflows, and responsive visualization.',
            highlights: ['Fast Initial Load', 'Role-Based Access', 'Responsive Charts'],
        },
        {
            title: 'Aether Cloud Console',
            service: 'Custom Software / Web App',
            tags: 'Cloud Operations & Web Portal',
            metric: 'Systems Portal',
            image: '/images/projects/project-cloud.jpg',
            summary: 'Multi-region cloud management console replacing legacy screens with clean modular navigation and indexed API endpoints.',
            highlights: ['Fast Navigation', 'REST & Webhooks', 'Reliable Uptime'],
        },
        {
            title: 'Veloce Commerce',
            service: 'E-Commerce Website Development',
            tags: 'Custom E-Commerce Storefront',
            metric: 'Online Store',
            image: '/images/projects/project-commerce.jpg',
            summary: 'Conversion-focused storefront featuring a streamlined single-page checkout, Stripe and Razorpay integration, and live inventory control.',
            highlights: ['One-Page Checkout', 'Integrated Payments', 'Mobile Catalog'],
        },
        {
            title: 'Nexus AI Ops',
            service: 'Custom Software / Web App',
            tags: 'Operations & Workflow Automation',
            metric: 'Web Application',
            image: '/images/projects/project-ai-ops.jpg',
            summary: 'Automated lead triage and operations workspace integrating background job queues and custom role-gated operator consoles.',
            highlights: ['Automated Lead Triage', 'Background Queues', 'Audit-Ready Access'],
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
    if (modalQuote) {
        modalQuote.addEventListener('click', () => {
            const p = projects[currentIdx];
            closeModal();
            window.selectService(p ? p.service : 'Website Development', p ? `Interested in a build similar to ${p.title}` : '');
        });
    }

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

window.selectService = (serviceName, briefNote = '') => {
    const select = document.getElementById('service_select');
    const message = document.getElementById('message');
    const enquiry = document.getElementById('quick-enquiry');
    const card = document.getElementById('enquiry-card');
    if (select && serviceName) {
        select.value = serviceName;
    }
    if (message && briefNote && !message.value.trim()) {
        message.value = `${briefNote}. `;
    }
    if (enquiry) {
        enquiry.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
    if (card) {
        card.classList.add('enquiry-highlight');
        setTimeout(() => card.classList.remove('enquiry-highlight'), 1900);
    }
};

const bootSiteMotion = () => {
    initCursorGridSpotlight('hero-section', 'hero-blueprint-glow', 'hero-cursor-wash', 0.42);
    initCursorGridSpotlight('technologies', 'tech-blueprint-glow', null, 0.45);
    initIndustriesGridSpotlight();
    initIndustriesCollageSync();
    initTestimonialSwitcher();
    initHeroTypewriter();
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
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootSiteMotion);
} else {
    bootSiteMotion();
}
