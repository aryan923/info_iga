/**
 * Scroll-activated Section Illumination & Card Border Beams
 * Cleanly toggles `.is-horizon-lit` on lower sections so `.border-beam` and
 * `.horizon-band-glow` ignite reliably as each section enters view.
 */
function initHorizonSectionGlow() {
    const wrap = document.getElementById('horizon-flow-wrap');
    if (!wrap) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sections = Array.from(wrap.querySelectorAll('.horizon-section'));
    if (!sections.length) return;

    if (prefersReducedMotion) {
        sections.forEach((sec) => sec.classList.add('is-horizon-lit'));
        return;
    }

    const updateLitSections = () => {
        const vh = window.innerHeight || 900;
        sections.forEach((sec) => {
            const sr = sec.getBoundingClientRect();
            sec.classList.toggle('is-horizon-lit', sr.top < vh * 0.94);
        });
    };

    updateLitSections();
    window.addEventListener('scroll', updateLitSections, { passive: true });
    window.addEventListener('resize', updateLitSections);
}

document.addEventListener('DOMContentLoaded', initHorizonSectionGlow);
