// ROI Calculator
function initROICalculator() {
    const trafficInput = document.getElementById('roi-traffic');
    const conversionInput = document.getElementById('roi-conversion');
    const orderValueInput = document.getElementById('roi-order-value');

    const trafficVal = document.getElementById('val-traffic');
    const conversionVal = document.getElementById('val-conversion');
    const orderValueVal = document.getElementById('val-order-value');

    const currentRevenueEl = document.getElementById('roi-current-revenue');
    const projectedRevenueEl = document.getElementById('roi-projected-revenue');
    const upliftEl = document.getElementById('roi-uplift');

    if (!trafficInput || !conversionInput || !orderValueInput) return;

    function calculate() {
        const traffic = parseInt(trafficInput.value);
        const currentConversion = parseFloat(conversionInput.value);
        const orderValue = parseInt(orderValueInput.value);

        // Show current input values
        if (trafficVal) trafficVal.textContent = traffic.toLocaleString();
        if (conversionVal) conversionVal.textContent = currentConversion.toFixed(1) + '%';
        if (orderValueVal) orderValueVal.textContent = '$' + orderValue;

        // Calculate current revenue
        const currentRevenue = (traffic * (currentConversion / 100)) * orderValue;

        // Cyber-Organic optimization assumes a 45% relative conversion uplift (standard automation & speed boost)
        const optimizedConversion = Math.min(10, currentConversion * 1.45);
        const projectedRevenue = (traffic * (optimizedConversion / 100)) * orderValue;
        const uplift = projectedRevenue - currentRevenue;

        // Animate/update numbers
        if (currentRevenueEl) currentRevenueEl.textContent = '$' + Math.round(currentRevenue).toLocaleString();
        if (projectedRevenueEl) projectedRevenueEl.textContent = '$' + Math.round(projectedRevenue).toLocaleString();
        if (upliftEl) upliftEl.textContent = '+$' + Math.round(uplift).toLocaleString();

        // Update SVG ROI Chart heights
        const currentBar = document.getElementById('chart-bar-current');
        const projectedBar = document.getElementById('chart-bar-projected');
        if (currentBar && projectedBar) {
            const maxVal = Math.max(currentRevenue, projectedRevenue) || 1;
            const currentPct = (currentRevenue / maxVal) * 100;
            const projectedPct = (projectedRevenue / maxVal) * 100;
            currentBar.style.height = `${currentPct}%`;
            projectedBar.style.height = `${projectedPct}%`;
        }
    }

    trafficInput.addEventListener('input', calculate);
    conversionInput.addEventListener('input', calculate);
    orderValueInput.addEventListener('input', calculate);

    // Initial calculation
    calculate();
}

// Live stats tick for the home page
function initLiveStats() {
    const liveVisitsEl = document.getElementById('live-visits');
    const liveLoadEl = document.getElementById('live-load');
    const liveConversionsEl = document.getElementById('live-conversions');

    if (!liveVisitsEl && !liveLoadEl && !liveConversionsEl) return;

    setInterval(() => {
        if (liveVisitsEl) {
            let current = parseInt(liveVisitsEl.textContent.replace(/,/g, ''));
            current += Math.floor(Math.random() * 5) + 1;
            liveVisitsEl.textContent = current.toLocaleString();
        }
        if (liveConversionsEl) {
            let current = parseInt(liveConversionsEl.textContent.replace(/,/g, ''));
            current += Math.random() > 0.7 ? 1 : 0;
            liveConversionsEl.textContent = current.toLocaleString();
        }
        if (liveLoadEl) {
            let speed = 420 + Math.floor(Math.random() * 40) - 20;
            liveLoadEl.textContent = speed + 'ms';
        }
    }, 2000);
}

// Ecosystem status toggles for Solutions page
function initEcosystemToggles() {
    const nodes = document.querySelectorAll('.eco-node');
    const detailsTitle = document.getElementById('eco-details-title');
    const detailsDesc = document.getElementById('eco-details-desc');

    if (!nodes.length || !detailsTitle || !detailsDesc) return;

    nodes.forEach(node => {
        node.addEventListener('click', () => {
            // Remove active style from all nodes
            nodes.forEach(n => {
                n.classList.remove('border-neon-cyan', 'shadow-neon-cyan');
                n.classList.add('border-slate-800');
            });
            // Add active style to selected
            node.classList.add('border-neon-cyan', 'shadow-neon-cyan');
            node.classList.remove('border-slate-800');

            // Update details block
            const name = node.getAttribute('data-name');
            const desc = node.getAttribute('data-desc');
            detailsTitle.textContent = name;
            detailsDesc.textContent = desc;
        });
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initROICalculator();
    initLiveStats();
    initEcosystemToggles();
});
