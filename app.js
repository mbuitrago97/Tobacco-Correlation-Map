// ============================================================
//  DATA — Organ Systems
// ============================================================
const organSystems = [
    { id: 'integumentary', name: 'Integumentary', icon: '🧬', desc: 'Skin, hair, nails — the body\'s outermost barrier. Tobacco accelerates aging, causes wrinkles, impairs wound healing, and is linked to skin cancers.' },
    { id: 'skeletal',      name: 'Skeletal',      icon: '🦴', desc: 'Bones, joints, and cartilage. Tobacco reduces bone density, increases fracture risk, and delays bone healing after injury.' },
    { id: 'muscular',      name: 'Muscular',      icon: '💪', desc: 'Skeletal, smooth, and cardiac muscle tissue. Tobacco impairs blood flow to muscles, reduces strength, and slows recovery.' },
    { id: 'nervous',       name: 'Nervous',       icon: '🧠', desc: 'Brain, spinal cord, and peripheral nerves. Nicotine is highly addictive, altering dopamine pathways and increasing stroke risk.' },
    { id: 'endocrine',     name: 'Endocrine',     icon: '⚗️', desc: 'Hormone-producing glands including thyroid, adrenals, and pancreas. Tobacco disrupts insulin signaling and increases diabetes risk.' },
    { id: 'circulatory',   name: 'Circulatory',   icon: '❤️', desc: 'Heart and blood vessels. Tobacco is a leading cause of cardiovascular disease, atherosclerosis, and heart attacks.' },
    { id: 'immune',        name: 'Immune',        icon: '🛡️', desc: 'White blood cells, antibodies, and lymphoid organs. Tobacco suppresses immune function and increases susceptibility to infections.' },
    { id: 'lymphatic',     name: 'Lymphatic',     icon: '🌿', desc: 'Lymph nodes, vessels, and fluid. Tobacco impairs lymphatic drainage and is associated with lymphoma risk.' },
    { id: 'respiratory',   name: 'Respiratory',   icon: '🫁', desc: 'Lungs, airways, and diaphragm. The system most directly damaged by inhaled tobacco — leading cause of COPD and lung cancer.' },
    { id: 'digestive',     name: 'Digestive',     icon: '🫃', desc: 'Mouth, esophagus, stomach, intestines, liver. Tobacco causes oral cancers, peptic ulcers, and liver damage.' },
    { id: 'urinary',       name: 'Urinary',       icon: '🫘', desc: 'Kidneys, bladder, and ureters. Tobacco carcinogens are filtered and concentrated in urine, directly causing bladder cancer.' },
    { id: 'reproductive',  name: 'Reproductive',  icon: '🧫', desc: 'Reproductive organs and hormones. Tobacco reduces fertility, causes erectile dysfunction, and increases pregnancy complications.' },
];

// ============================================================
//  DATA — Tobacco Products
// ============================================================
const tobaccoProducts = [
    { id: 'cigarettes',    name: 'Cigarettes',        icon: '🚬', desc: 'The most widely used and studied tobacco product. Contains over 7,000 chemicals, 70+ known carcinogens. Responsible for ~480,000 deaths/year in the US alone.' },
    { id: 'cigars',        name: 'Cigars',            icon: '🪵', desc: 'Wrapped in tobacco leaf, containing higher concentrations of toxins per unit than cigarettes. Even without inhaling, oral and upper-body cancers are significantly elevated.' },
    { id: 'smokeless',     name: 'Smokeless Tobacco', icon: '🫙', desc: 'Chewing tobacco, snuff, and dip. Direct contact with oral tissues delivers high doses of nicotine and carcinogens including nitrosamines.' },
    { id: 'ecigarettes',   name: 'E-Cigarettes',      icon: '💨', desc: 'Battery-powered devices delivering aerosolized nicotine and flavorings. While potentially less harmful than combustibles, they carry emerging respiratory and cardiovascular risks.' },
    { id: 'hookah',        name: 'Hookah / Shisha',   icon: '🫧', desc: 'Water pipe smoking. A single session can equal 100+ cigarette puffs. Despite the water filtration myth, hookah delivers significant toxins and carbon monoxide.' },
    { id: 'pipe',          name: 'Pipe Tobacco',      icon: '🪈', desc: 'Loose tobacco smoked in a pipe. Associated with cancers of the mouth, throat, esophagus, and larynx even without deep inhalation.' },
    { id: 'heatnotburn',   name: 'Heat-Not-Burn',     icon: '🔥', desc: 'Products like IQOS that heat tobacco without combustion. Produces fewer toxicants than cigarettes but still delivers nicotine and harmful chemicals.' },
    { id: 'nicpouches',    name: 'Nicotine Pouches',  icon: '💊', desc: 'Tobacco-free pouches containing synthetic nicotine. Absorbed through oral mucosa. Lower risk profile but still deliver addictive nicotine and may affect cardiovascular and digestive systems.' },
];

// ============================================================
//  DATA — Correlation Matrix
//  severity: severe | high | moderate | low | minimal
// ============================================================
const correlations = {
    cigarettes: {
        integumentary: { severity: 'high',     detail: 'Premature skin aging, wrinkles, yellowing. Impaired wound healing. Increased risk of squamous cell carcinoma and psoriasis.' },
        skeletal:      { severity: 'moderate',  detail: 'Reduced bone mineral density (osteoporosis). 40% increased hip fracture risk. Impaired fracture healing and spinal disc degeneration.' },
        muscular:      { severity: 'moderate',  detail: 'Reduced muscle protein synthesis, impaired blood flow. Decreased exercise capacity and slower post-exercise recovery.' },
        nervous:       { severity: 'severe',    detail: 'Nicotine addiction via dopamine pathway hijacking. 2-4x increased stroke risk. Accelerated cognitive decline and increased Alzheimer\'s risk.' },
        endocrine:     { severity: 'high',      detail: 'Insulin resistance → 30-40% higher Type 2 diabetes risk. Thyroid dysfunction. Disrupted cortisol and sex hormone levels.' },
        circulatory:   { severity: 'severe',    detail: 'Leading modifiable risk factor for heart disease. Atherosclerosis, hypertension, 2-4x coronary heart disease risk. Peripheral artery disease.' },
        immune:        { severity: 'high',      detail: 'Suppressed T-cell and NK cell function. Chronic inflammation. Increased susceptibility to infections including pneumonia and tuberculosis.' },
        lymphatic:     { severity: 'moderate',  detail: 'Impaired lymphatic drainage. Increased risk of Hodgkin and non-Hodgkin lymphoma. Reduced lymph node immune surveillance.' },
        respiratory:   { severity: 'severe',    detail: 'COPD, emphysema, chronic bronchitis. 15-30x increased lung cancer risk. Destroys cilia and alveoli irreversibly.' },
        digestive:     { severity: 'severe',    detail: 'Oral, esophageal, stomach, pancreatic, and colorectal cancers. Peptic ulcers, GERD, Crohn\'s disease exacerbation.' },
        urinary:       { severity: 'high',      detail: 'Bladder cancer (3x risk) — carcinogens concentrated in urine. Kidney cancer. Accelerated chronic kidney disease progression.' },
        reproductive:  { severity: 'high',      detail: 'Reduced fertility (both sexes). Erectile dysfunction. Preterm birth, low birth weight, placental complications, and SIDS.' },
    },
    cigars: {
        integumentary: { severity: 'moderate',  detail: 'Similar aging effects to cigarettes though less studied. Increased lip and oral mucosal lesion risk.' },
        skeletal:      { severity: 'low',       detail: 'Modest association with reduced bone density, less pronounced than cigarette smoking.' },
        muscular:      { severity: 'low',       detail: 'Reduced oxygen delivery from carbon monoxide exposure during smoking sessions.' },
        nervous:       { severity: 'high',      detail: 'Significant nicotine delivery — a single cigar can contain as much nicotine as a pack of cigarettes. Addiction and stroke risk.' },
        endocrine:     { severity: 'moderate',  detail: 'Hormonal disruption similar to cigarettes. Increased pancreatic cancer risk affecting insulin production.' },
        circulatory:   { severity: 'high',      detail: 'Elevated heart disease and aortic aneurysm risk. Carbon monoxide and nicotine increase blood pressure and heart rate.' },
        immune:        { severity: 'moderate',  detail: 'Immunosuppressive effects from inhaled and oral toxin exposure. Inflammatory response elevation.' },
        lymphatic:     { severity: 'low',       detail: 'Some evidence of lymphatic impairment, less studied than cigarettes.' },
        respiratory:   { severity: 'high',      detail: 'Even without inhaling: 5x increased COPD risk. Laryngeal and lung cancers. Heavy cigar use rivals cigarette risk.' },
        digestive:     { severity: 'severe',    detail: 'Very high oral, esophageal, and laryngeal cancer risk due to direct smoke exposure. Pancreatic cancer elevation.' },
        urinary:       { severity: 'moderate',  detail: 'Elevated bladder and kidney cancer risk, particularly in those who inhale cigar smoke.' },
        reproductive:  { severity: 'moderate',  detail: 'Reduced fertility. Secondhand exposure harms fetal development.' },
    },
    smokeless: {
        integumentary: { severity: 'moderate',  detail: 'Oral leukoplakia (white mucosal patches). Gum recession exposing roots. Facial skin effects less pronounced than smoked tobacco.' },
        skeletal:      { severity: 'low',       detail: 'Limited direct evidence. Nicotine may still impair bone metabolism.' },
        muscular:      { severity: 'low',       detail: 'Nicotine-related vasoconstriction reduces muscle blood flow. Limited direct muscle toxicity.' },
        nervous:       { severity: 'high',      detail: 'Rapid nicotine absorption through oral mucosa. Highly addictive. Altered neurotransmitter balance.' },
        endocrine:     { severity: 'moderate',  detail: 'Insulin resistance and metabolic disruption. Some evidence of pancreatic effects.' },
        circulatory:   { severity: 'high',      detail: 'Increased heart rate and blood pressure. Elevated risk of fatal heart attack and stroke.' },
        immune:        { severity: 'moderate',  detail: 'Local immune suppression in oral tissues. Systemic inflammatory markers elevated.' },
        lymphatic:     { severity: 'low',       detail: 'Limited evidence; possible impairment of cervical lymph nodes from chronic oral inflammation.' },
        respiratory:   { severity: 'low',       detail: 'No combustion — minimal direct respiratory exposure. Some nasal effects from snuff use.' },
        digestive:     { severity: 'severe',    detail: '70% increased oral cancer risk. Esophageal cancer from swallowed juice. Gum disease and tooth loss.' },
        urinary:       { severity: 'moderate',  detail: 'Nitrosamines metabolized and excreted through kidneys. Possible kidney and bladder effects.' },
        reproductive:  { severity: 'moderate',  detail: 'Reduced sperm count and motility. Pregnancy complications from nicotine exposure.' },
    },
    ecigarettes: {
        integumentary: { severity: 'low',       detail: 'Emerging evidence of impaired wound healing. Nicotine constricts blood vessels supplying skin.' },
        skeletal:      { severity: 'minimal',   detail: 'Limited evidence. Nicotine may affect bone remodeling but long-term data is insufficient.' },
        muscular:      { severity: 'minimal',   detail: 'Potential effects from nicotine-induced vasoconstriction. Research is ongoing.' },
        nervous:       { severity: 'high',      detail: 'Delivers addictive nicotine. Especially harmful to adolescent brain development — prefrontal cortex effects. Mood and attention disorders.' },
        endocrine:     { severity: 'moderate',  detail: 'Nicotine disrupts insulin signaling. Flavorings may have endocrine-disrupting properties.' },
        circulatory:   { severity: 'high',      detail: 'Acute increases in heart rate and blood pressure. Endothelial dysfunction. Oxidative stress on blood vessels.' },
        immune:        { severity: 'moderate',  detail: 'Aerosol exposure suppresses airway immune defenses. Altered macrophage function. Increased infection susceptibility.' },
        lymphatic:     { severity: 'minimal',   detail: 'Limited research. Potential systemic inflammatory effects may impact lymphatic function.' },
        respiratory:   { severity: 'high',      detail: 'EVALI (e-cigarette lung injury). Airway inflammation, bronchospasm. Long-term risks still being studied.' },
        digestive:     { severity: 'low',       detail: 'Nicotine can affect gut motility. Some flavoring chemicals may be cytotoxic to oral cells.' },
        urinary:       { severity: 'low',       detail: 'Limited evidence. Nicotine metabolites excreted through urinary system.' },
        reproductive:  { severity: 'moderate',  detail: 'Nicotine impairs fetal development. Animal studies show reduced fertility. Harmful in pregnancy.' },
    },
    hookah: {
        integumentary: { severity: 'moderate',  detail: 'Similar skin aging as cigarettes from carbon monoxide and free radicals. Often underestimated due to social perception.' },
        skeletal:      { severity: 'low',       detail: 'Carbon monoxide exposure may impair bone healing. Limited direct evidence.' },
        muscular:      { severity: 'low',       detail: 'High carbon monoxide levels reduce oxygen delivery to muscles during and after sessions.' },
        nervous:       { severity: 'high',      detail: 'Significant nicotine and carbon monoxide delivery. Headaches, dizziness. Addiction potential comparable to cigarettes.' },
        endocrine:     { severity: 'moderate',  detail: 'Hormonal disruption from heavy metal and chemical exposure. Metabolic effects from nicotine.' },
        circulatory:   { severity: 'high',      detail: 'Acute blood pressure and heart rate elevation. Carbon monoxide binds hemoglobin. Atherosclerosis risk.' },
        immune:        { severity: 'moderate',  detail: 'Impaired pulmonary immune response. Shared mouthpieces increase infectious disease transmission risk.' },
        lymphatic:     { severity: 'low',       detail: 'Some evidence of inflammatory lymphatic effects. Less studied than cigarettes.' },
        respiratory:   { severity: 'severe',    detail: 'One session ≈ 100+ cigarette puffs. Delivers tar, heavy metals, and carcinogens. COPD and lung cancer risk elevated.' },
        digestive:     { severity: 'high',      detail: 'Oral cancer, esophageal cancer. Gastric effects from swallowed smoke toxins. Periodontal disease.' },
        urinary:       { severity: 'moderate',  detail: 'Carcinogens in hookah smoke linked to bladder cancer. Heavy metal filtration by kidneys.' },
        reproductive:  { severity: 'high',      detail: 'Reduced fertility in both sexes. Low birth weight and preterm delivery in pregnant users.' },
    },
    pipe: {
        integumentary: { severity: 'moderate',  detail: 'Lip and facial skin cancer from direct smoke contact. Premature aging of facial skin.' },
        skeletal:      { severity: 'low',       detail: 'Modest bone density effects. Less data than cigarettes due to smaller user population.' },
        muscular:      { severity: 'low',       detail: 'Carbon monoxide and nicotine effects on muscle perfusion similar to other smoked forms.' },
        nervous:       { severity: 'high',      detail: 'Nicotine addiction though sometimes less severe than cigarettes. Stroke risk elevated.' },
        endocrine:     { severity: 'moderate',  detail: 'Similar hormonal disruption to other tobacco forms. Thyroid and adrenal effects.' },
        circulatory:   { severity: 'high',      detail: 'Increased cardiovascular mortality. Arterial stiffness and hypertension.' },
        immune:        { severity: 'moderate',  detail: 'Chronic smoke exposure suppresses immune function in airways and systemically.' },
        lymphatic:     { severity: 'low',       detail: 'Limited evidence of direct lymphatic effects from pipe smoking.' },
        respiratory:   { severity: 'high',      detail: 'Lung cancer risk elevated (even without deep inhalation). Chronic bronchitis and airway disease.' },
        digestive:     { severity: 'severe',    detail: 'Very high risk of lip, tongue, oral cavity, and esophageal cancers. Direct smoke contact with tissues.' },
        urinary:       { severity: 'moderate',  detail: 'Bladder cancer risk elevation from tobacco-specific carcinogens.' },
        reproductive:  { severity: 'moderate',  detail: 'Fertility effects similar to other tobacco products. Secondhand smoke harms pregnancies.' },
    },
    heatnotburn: {
        integumentary: { severity: 'low',       detail: 'Reduced skin effects compared to cigarettes due to lower toxicant levels. Still delivers nicotine affecting blood flow.' },
        skeletal:      { severity: 'minimal',   detail: 'Very limited evidence. Expected to be lower risk than combustibles.' },
        muscular:      { severity: 'minimal',   detail: 'Lower carbon monoxide exposure than cigarettes. Nicotine effects on muscle perfusion persist.' },
        nervous:       { severity: 'high',      detail: 'Delivers nicotine efficiently — maintains addiction. Similar neurotransmitter disruption as cigarettes.' },
        endocrine:     { severity: 'moderate',  detail: 'Nicotine-driven insulin resistance persists. Some reduction in other endocrine toxicant exposure.' },
        circulatory:   { severity: 'high',      detail: 'Nicotine raises blood pressure and heart rate. Reduced (but not eliminated) cardiovascular toxicant exposure.' },
        immune:        { severity: 'moderate',  detail: 'Fewer combustion byproducts but still impairs airway immune defenses. Inflammatory marker elevation.' },
        lymphatic:     { severity: 'minimal',   detail: 'Limited evidence. Expected lower impact than combustible tobacco.' },
        respiratory:   { severity: 'moderate',  detail: 'Reduced tar and carcinogen exposure vs. cigarettes. Still delivers irritants and fine particulates to lungs.' },
        digestive:     { severity: 'moderate',  detail: 'Oral effects from nicotine and residual toxicants. Lower cancer risk profile than combustibles.' },
        urinary:       { severity: 'low',       detail: 'Reduced carcinogen load compared to cigarettes. Some metabolites still processed by kidneys.' },
        reproductive:  { severity: 'moderate',  detail: 'Nicotine harms fetal development regardless of delivery mechanism. Fertility effects persist.' },
    },
    nicpouches: {
        integumentary: { severity: 'low',       detail: 'Oral mucosal irritation at site of placement. Minimal systemic skin effects compared to smoked products.' },
        skeletal:      { severity: 'minimal',   detail: 'Very limited evidence. Nicotine may have minor effects on bone remodeling.' },
        muscular:      { severity: 'minimal',   detail: 'Nicotine effects on vasoconstriction may modestly affect muscle blood flow.' },
        nervous:       { severity: 'high',      detail: 'Delivers pharmacologically active nicotine. Addiction, mood alteration, and adolescent brain development concerns.' },
        endocrine:     { severity: 'moderate',  detail: 'Nicotine affects insulin sensitivity, cortisol release, and catecholamine levels.' },
        circulatory:   { severity: 'moderate',  detail: 'Nicotine increases heart rate and blood pressure. Lower overall cardiovascular risk than smoked products.' },
        immune:        { severity: 'low',       detail: 'Local oral immune effects. Nicotine has immunomodulatory properties but no combustion-related immune suppression.' },
        lymphatic:     { severity: 'minimal',   detail: 'Minimal evidence of impact. No smoke or vapor exposure to lymphatic tissue.' },
        respiratory:   { severity: 'minimal',   detail: 'No inhalation involved — respiratory system largely spared.' },
        digestive:     { severity: 'moderate',  detail: 'Gum irritation, mouth sores. Nicotine affects gut motility. Long-term oral effects under study.' },
        urinary:       { severity: 'low',       detail: 'Nicotine metabolites processed by kidneys. No tobacco-specific nitrosamines at significant levels.' },
        reproductive:  { severity: 'moderate',  detail: 'Nicotine exposure during pregnancy harms fetal development. May affect sperm quality.' },
    },
};

// ============================================================
//  SEVERITY CONFIG
// ============================================================
const severityConfig = {
    severe:   { color: '#ff3366', glow: 'rgba(255,51,102,0.4)',  weight: 3.5, opacity: 0.7, label: 'Severe',   score: 5 },
    high:     { color: '#ff6b35', glow: 'rgba(255,107,53,0.35)', weight: 2.8, opacity: 0.55, label: 'High',    score: 4 },
    moderate: { color: '#ffb800', glow: 'rgba(255,184,0,0.3)',   weight: 2,   opacity: 0.4,  label: 'Moderate', score: 3 },
    low:      { color: '#36d6a0', glow: 'rgba(54,214,160,0.25)', weight: 1.5, opacity: 0.25, label: 'Low',     score: 2 },
    minimal:  { color: '#4ea8de', glow: 'rgba(78,168,222,0.2)',  weight: 1,   opacity: 0.15, label: 'Emerging', score: 1 },
};

// ============================================================
//  APP STATE
// ============================================================
let activeNode = null;
let containerRect = null;
let organNodes = {};
let productNodes = {};
const svgNS = 'http://www.w3.org/2000/svg';

// ============================================================
//  INITIALIZATION
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    buildNodes();
    window.addEventListener('resize', debounce(onResize, 200));
    requestAnimationFrame(() => {
        onResize();
        drawAllConnections();
    });

    document.getElementById('panel-close').addEventListener('click', closePanel);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closePanel(); });
});

// ============================================================
//  BUILD NODES
// ============================================================
function buildNodes() {
    const organRing = document.getElementById('organ-ring');
    const productRing = document.getElementById('product-ring');

    organSystems.forEach((sys, i) => {
        const node = document.createElement('div');
        node.className = 'node organ-node';
        node.id = `organ-${sys.id}`;
        node.style.setProperty('--delay', `${i * 0.06}s`);
        node.innerHTML = `
            <span class="node-icon">${sys.icon}</span>
            <span class="node-label">${sys.name}</span>
        `;
        node.addEventListener('click', () => onNodeClick('organ', sys.id));
        node.addEventListener('mouseenter', e => showTooltip(e, sys.name, sys.desc));
        node.addEventListener('mousemove', moveTooltip);
        node.addEventListener('mouseleave', hideTooltip);
        organRing.appendChild(node);
        organNodes[sys.id] = node;
    });

    tobaccoProducts.forEach((prod, i) => {
        const node = document.createElement('div');
        node.className = 'node product-node';
        node.id = `product-${prod.id}`;
        node.style.setProperty('--delay', `${(organSystems.length + i) * 0.06}s`);
        node.innerHTML = `
            <span class="node-icon">${prod.icon}</span>
            <span class="node-label">${prod.name}</span>
        `;
        node.addEventListener('click', () => onNodeClick('product', prod.id));
        node.addEventListener('mouseenter', e => showTooltip(e, prod.name, prod.desc));
        node.addEventListener('mousemove', moveTooltip);
        node.addEventListener('mouseleave', hideTooltip);
        productRing.appendChild(node);
        productNodes[prod.id] = node;
    });
}

// ============================================================
//  LAYOUT — position nodes in elliptical rings
// ============================================================
function layoutNodes() {
    const container = document.getElementById('visualization-container');
    containerRect = container.getBoundingClientRect();
    const cx = containerRect.width / 2;
    const cy = containerRect.height / 2;

    // Determine radii based on container size
    const minDim = Math.min(containerRect.width, containerRect.height);
    const organRx = minDim * 0.28;
    const organRy = minDim * 0.3;
    const productRx = minDim * 0.44;
    const productRy = minDim * 0.42;

    // Lay organ systems in inner ellipse
    organSystems.forEach((sys, i) => {
        const angle = (i / organSystems.length) * Math.PI * 2 - Math.PI / 2;
        const x = cx + organRx * Math.cos(angle);
        const y = cy + organRy * Math.sin(angle);
        const node = organNodes[sys.id];
        node.style.left = `${x}px`;
        node.style.top = `${y}px`;
        node._cx = x;
        node._cy = y;
    });

    // Lay product nodes in outer ellipse
    tobaccoProducts.forEach((prod, i) => {
        const angle = (i / tobaccoProducts.length) * Math.PI * 2 - Math.PI / 2;
        const x = cx + productRx * Math.cos(angle);
        const y = cy + productRy * Math.sin(angle);
        const node = productNodes[prod.id];
        node.style.left = `${x}px`;
        node.style.top = `${y}px`;
        node._cx = x;
        node._cy = y;
    });
}

// ============================================================
//  CONNECTIONS — SVG curved lines
// ============================================================
function drawAllConnections() {
    const svg = document.getElementById('connection-svg');
    svg.innerHTML = '';
    svg.setAttribute('width', containerRect.width);
    svg.setAttribute('height', containerRect.height);

    // Draw all connections at base opacity
    for (const prodId of Object.keys(correlations)) {
        const prodCorr = correlations[prodId];
        for (const organId of Object.keys(prodCorr)) {
            const { severity } = prodCorr[organId];
            const cfg = severityConfig[severity];
            const pNode = productNodes[prodId];
            const oNode = organNodes[organId];
            if (!pNode || !oNode) continue;

            const path = createCurvedPath(pNode._cx, pNode._cy, oNode._cx, oNode._cy);
            const pathEl = document.createElementNS(svgNS, 'path');
            pathEl.setAttribute('d', path);
            pathEl.setAttribute('fill', 'none');
            pathEl.setAttribute('stroke', cfg.color);
            pathEl.setAttribute('stroke-width', cfg.weight);
            pathEl.setAttribute('opacity', cfg.opacity * 0.35);
            pathEl.setAttribute('stroke-linecap', 'round');
            pathEl.dataset.product = prodId;
            pathEl.dataset.organ = organId;
            pathEl.dataset.severity = severity;
            pathEl.style.setProperty('--line-color', cfg.glow);
            svg.appendChild(pathEl);
        }
    }
}

function createCurvedPath(x1, y1, x2, y2) {
    // Use a quadratic bezier through the center for nice curves
    const cx = containerRect.width / 2;
    const cy = containerRect.height / 2;
    // Control point biased toward center
    const cpx = cx + (x1 + x2 - 2 * cx) * 0.15;
    const cpy = cy + (y1 + y2 - 2 * cy) * 0.15;
    return `M ${x1} ${y1} Q ${cpx} ${cpy} ${x2} ${y2}`;
}

// ============================================================
//  INTERACTION — Click
// ============================================================
function onNodeClick(type, id) {
    // If clicking the same node, deselect
    if (activeNode && activeNode.type === type && activeNode.id === id) {
        closePanel();
        return;
    }

    activeNode = { type, id };

    // Hide instructions
    const instr = document.getElementById('instructions');
    instr.classList.add('hidden');

    // Highlight connections
    highlightConnections(type, id);

    // Show detail panel
    showPanel(type, id);
}

function highlightConnections(type, id) {
    const svg = document.getElementById('connection-svg');
    const paths = svg.querySelectorAll('path');
    const allNodes = [...Object.values(organNodes), ...Object.values(productNodes)];

    // Determine which nodes and paths to highlight
    let connectedProducts = new Set();
    let connectedOrgans = new Set();

    if (type === 'product') {
        const prodCorr = correlations[id] || {};
        connectedProducts.add(id);
        Object.keys(prodCorr).forEach(oId => connectedOrgans.add(oId));
    } else {
        connectedOrgans.add(id);
        Object.keys(correlations).forEach(pId => {
            if (correlations[pId][id]) connectedProducts.add(pId);
        });
    }

    // Fade / highlight paths
    paths.forEach(p => {
        const matches = (type === 'product')
            ? p.dataset.product === id
            : p.dataset.organ === id;

        if (matches) {
            const cfg = severityConfig[p.dataset.severity];
            p.classList.remove('connection-faded');
            p.classList.add('connection-highlight');
            p.setAttribute('opacity', cfg.opacity * 1.5);
            p.setAttribute('stroke-width', cfg.weight * 1.4);
        } else {
            p.classList.remove('connection-highlight');
            p.classList.add('connection-faded');
        }
    });

    // Fade / highlight nodes
    Object.entries(organNodes).forEach(([nId, node]) => {
        node.classList.remove('active', 'faded', 'highlighted');
        if (connectedOrgans.has(nId)) {
            node.classList.add('highlighted');
            if (type === 'organ' && nId === id) node.classList.add('active');
        } else {
            node.classList.add('faded');
        }
    });

    Object.entries(productNodes).forEach(([nId, node]) => {
        node.classList.remove('active', 'faded', 'highlighted');
        if (connectedProducts.has(nId)) {
            node.classList.add('highlighted');
            if (type === 'product' && nId === id) node.classList.add('active');
        } else {
            node.classList.add('faded');
        }
    });
}

function resetHighlights() {
    const svg = document.getElementById('connection-svg');
    const paths = svg.querySelectorAll('path');

    paths.forEach(p => {
        p.classList.remove('connection-faded', 'connection-highlight');
        const cfg = severityConfig[p.dataset.severity];
        p.setAttribute('opacity', cfg.opacity * 0.35);
        p.setAttribute('stroke-width', cfg.weight);
    });

    Object.values(organNodes).forEach(n => n.classList.remove('active', 'faded', 'highlighted'));
    Object.values(productNodes).forEach(n => n.classList.remove('active', 'faded', 'highlighted'));
}

// ============================================================
//  DETAIL PANEL
// ============================================================
function showPanel(type, id) {
    const panel = document.getElementById('detail-panel');
    const panelIcon = document.getElementById('panel-icon');
    const panelTitle = document.getElementById('panel-title');
    const panelDesc = document.getElementById('panel-description');
    const panelCorr = document.getElementById('panel-correlations');

    let data, corrList;

    if (type === 'product') {
        data = tobaccoProducts.find(p => p.id === id);
        corrList = Object.entries(correlations[id] || {}).map(([organId, info]) => {
            const organ = organSystems.find(o => o.id === organId);
            return { name: organ.name, icon: organ.icon, ...info };
        });
    } else {
        data = organSystems.find(o => o.id === id);
        corrList = [];
        Object.entries(correlations).forEach(([prodId, orgMap]) => {
            if (orgMap[id]) {
                const prod = tobaccoProducts.find(p => p.id === prodId);
                corrList.push({ name: prod.name, icon: prod.icon, ...orgMap[id] });
            }
        });
    }

    // Sort by severity score descending
    corrList.sort((a, b) => severityConfig[b.severity].score - severityConfig[a.severity].score);

    panelIcon.textContent = data.icon;
    panelTitle.textContent = data.name;
    panelDesc.textContent = data.desc;

    panelCorr.innerHTML = corrList.map(c => `
        <div class="correlation-card">
            <div class="correlation-card-header">
                <span class="correlation-card-name">
                    <span class="card-icon">${c.icon}</span>
                    ${c.name}
                </span>
                <span class="severity-badge ${c.severity}">${severityConfig[c.severity].label}</span>
            </div>
            <div class="correlation-card-detail">${c.detail}</div>
            <div class="severity-bar">
                <div class="severity-bar-fill ${c.severity}"></div>
            </div>
        </div>
    `).join('');

    panel.classList.remove('panel-hidden');
    panel.classList.add('panel-visible');
}

function closePanel() {
    const panel = document.getElementById('detail-panel');
    panel.classList.remove('panel-visible');
    panel.classList.add('panel-hidden');
    activeNode = null;
    resetHighlights();
    document.getElementById('instructions').classList.remove('hidden');
}

// ============================================================
//  TOOLTIP
// ============================================================
function showTooltip(e, title, body) {
    const tip = document.getElementById('tooltip');
    document.getElementById('tooltip-title').textContent = title;
    document.getElementById('tooltip-body').textContent = body;
    tip.classList.remove('tooltip-hidden');
    tip.classList.add('tooltip-visible');
    positionTooltip(e);
}

function moveTooltip(e) {
    positionTooltip(e);
}

function hideTooltip() {
    const tip = document.getElementById('tooltip');
    tip.classList.remove('tooltip-visible');
    tip.classList.add('tooltip-hidden');
}

function positionTooltip(e) {
    const tip = document.getElementById('tooltip');
    const x = e.clientX + 16;
    const y = e.clientY - 10;
    tip.style.left = `${Math.min(x, window.innerWidth - 240)}px`;
    tip.style.top = `${Math.min(y, window.innerHeight - 100)}px`;
}

// ============================================================
//  RESIZE
// ============================================================
function onResize() {
    layoutNodes();
    drawAllConnections();

    // Re-apply highlights if active
    if (activeNode) {
        highlightConnections(activeNode.type, activeNode.id);
    }
}

// ============================================================
//  UTILITIES
// ============================================================
function debounce(fn, ms) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), ms);
    };
}
