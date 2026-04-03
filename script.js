/* =============================================
   NAV MOBILE TOGGLE
============================================= */
function toggleMenu() {
  const m = document.getElementById('mobileMenu');
  m.classList.toggle('open');
}

/* =============================================
   SCROLL EFFECTS
============================================= */
window.addEventListener('scroll', () => {
  // Scroll-to-top button
  const btn = document.getElementById('scrollTop');
  if (window.scrollY > 400) btn.classList.add('visible');
  else btn.classList.remove('visible');
});

/* =============================================
   REVEAL ON SCROLL
============================================= */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* =============================================
   MULTI-STEP FORM
============================================= */
let currentStep = 1;
const TOTAL_STEPS = 4;

function setStep(step) {
  // Update panes
  document.querySelectorAll('.step-pane').forEach(p => p.classList.remove('active'));
  document.getElementById(`step-${step}`).classList.add('active');

  // Update dots and lines
  for (let i = 1; i <= TOTAL_STEPS; i++) {
    const dot = document.getElementById(`dot-${i}`);
    dot.classList.remove('active', 'done');
    if (i < step) dot.classList.add('done');
    else if (i === step) dot.classList.add('active');
  }
  for (let i = 1; i < TOTAL_STEPS; i++) {
    const line = document.getElementById(`line-${i}`);
    if (line) {
      line.classList.toggle('done', i < step);
    }
  }

  currentStep = step;
}

/**
 * Validate current step fields.
 * @param {number} step
 * @returns {boolean}
 */
function validateStep(step) {
  let valid = true;
  const required = {
    1: ['bizName', 'bizType', 'bizIndustry', 'bizDesc'],
    2: ['bizTarget', 'bizLocation', 'bizGoals'],
    3: ['bizCapital', 'bizRevModel'],
  };

  if (!required[step]) return true;

  required[step].forEach(id => {
    const el = document.getElementById(id);
    const val = el.value.trim();
    if (!val) {
      el.classList.add('error');
      valid = false;
    } else {
      el.classList.remove('error');
    }
  });

  return valid;
}

// Remove error on input
document.querySelectorAll('.form-control').forEach(el => {
  el.addEventListener('input', () => el.classList.remove('error'));
  el.addEventListener('change', () => el.classList.remove('error'));
});

function nextStep(step) {
  if (!validateStep(step)) return;
  if (step + 1 === 4) buildReview();
  setStep(step + 1);
  document.getElementById('generator').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function prevStep(step) {
  setStep(step - 1);
  document.getElementById('generator').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function buildReview() {
  const fields = [
    { label: 'Business Name',   id: 'bizName' },
    { label: 'Type',            id: 'bizType' },
    { label: 'Industry',        id: 'bizIndustry' },
    { label: 'Location',        id: 'bizLocation' },
    { label: 'Target Market',   id: 'bizTarget' },
    { label: 'Revenue Model',   id: 'bizRevModel' },
    { label: 'Startup Capital', id: 'bizCapital', prefix: '$' },
  ];
  let html = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 24px;">';
  fields.forEach(f => {
    const val = document.getElementById(f.id).value || '—';
    html += `
      <div>
        <div style="font-size:.73rem;color:var(--gray-500);text-transform:uppercase;letter-spacing:.08em;">${f.label}</div>
        <div style="color:var(--white);font-size:.9rem;font-weight:500;margin-top:2px;">${f.prefix||''}${val}</div>
      </div>`;
  });
  html += '</div>';
  document.getElementById('reviewSummary').innerHTML = html;
}

/* =============================================
   PLAN GENERATOR — Mock AI Output
   TODO: Replace generateMockPlan() body with
   a real API call to OpenAI / Claude API.
   The function signature remains the same.
============================================= */

/**
 * Main entry point: collects form data and generates plan.
 * To connect to an AI API, replace the mock calls in this
 * function with a fetch() to your chosen endpoint.
 */
async function generatePlan() {
  const data = collectFormData();

  // Show loading, hide button
  document.getElementById('generateBtn').style.display = 'none';
  document.getElementById('loadingOverlay').classList.add('active');

  // Simulate async AI processing steps
  await animateLoadingSteps();

  // ─────────────────────────────────────────
  // TO INTEGRATE AI API:
  // Replace the line below with:
  //   const plan = await callAIApi(data);
  // and implement callAIApi() to send a POST
  // request to OpenAI/Claude with the prompt.
  // ─────────────────────────────────────────
  const plan = generateMockPlan(data);

  // Hide loading
  document.getElementById('loadingOverlay').classList.remove('active');

  // Render output
  renderPlan(plan, data);
}

/** Collect all form values into a single object */
function collectFormData() {
  return {
    name:       document.getElementById('bizName').value.trim(),
    type:       document.getElementById('bizType').value,
    industry:   document.getElementById('bizIndustry').value,
    description:document.getElementById('bizDesc').value.trim(),
    target:     document.getElementById('bizTarget').value.trim(),
    location:   document.getElementById('bizLocation').value.trim(),
    goals:      document.getElementById('bizGoals').value.trim(),
    challenges: document.getElementById('bizChallenges').value.trim(),
    capital:    document.getElementById('bizCapital').value || '0',
    revModel:   document.getElementById('bizRevModel').value,
    revenue:    document.getElementById('bizRevenue').value || 'TBD',
    team:       document.getElementById('bizTeam').value || 'Not specified',
  };
}

/** Animate loading step checkmarks */
function animateLoadingSteps() {
  return new Promise(resolve => {
    const steps = ['ls1','ls2','ls3','ls4','ls5'];
    let i = 0;
    const iv = setInterval(() => {
      if (i > 0) {
        const prev = document.getElementById(steps[i - 1]);
        prev.classList.add('done');
        prev.querySelector('i').className = 'fa-solid fa-check';
      }
      if (i >= steps.length) { clearInterval(iv); resolve(); return; }
      i++;
    }, 600);
  });
}

/**
 * Mock plan generator — creates a rich, structured plan
 * purely from the user's inputs.
 * Replace this function body with your AI API call.
 */
function generateMockPlan(d) {
  const capital = parseFloat(d.capital) || 0;
  const yr1Rev  = parseFloat(d.revenue) || capital * 0.3;
  const yr2Rev  = yr1Rev * 1.8;
  const yr3Rev  = yr1Rev * 3.2;
  const opex    = capital * 0.55;
  const profitY1 = yr1Rev * 12 - opex;

  return {
    name: d.name,
    type: d.type,
    industry: d.industry,
    date: new Date().toLocaleDateString('en-GB', { year:'numeric', month:'long', day:'numeric' }),

    executiveSummary: `${d.name} is a ${d.type.toLowerCase()} operating in the ${d.industry} sector, headquartered in ${d.location}. The company's core mission is to ${d.description.substring(0,120)}… ${d.name} targets ${d.target} and will leverage a ${d.revModel} revenue model to achieve sustainable growth. With an initial capital deployment of $${Number(d.capital).toLocaleString()}, the business is positioned to capture a meaningful share of the rapidly evolving ${d.industry} market.`,

    businessDescription: `${d.name} addresses a critical need within the ${d.industry} space by offering ${d.description}. Operating as a ${d.type} entity based in ${d.location}, the company is designed to scale efficiently by serving ${d.target}. The founding team currently comprises ${d.team}. Key competitive differentiators include innovative product design, deep domain expertise, and an agile go-to-market model that allows rapid iteration based on customer feedback.`,

    marketAnalysis: {
      overview: `The global ${d.industry} market is experiencing significant growth driven by digital transformation, shifting consumer behaviours, and increased technology adoption. ${d.name}'s primary addressable market — ${d.target} in and around ${d.location} — represents a substantial, underserved opportunity.`,
      tam: `$42B global ${d.industry} market (2024 estimate)`,
      sam: `$1.8B serviceable market in target region`,
      som: `$54M realistically capturable in 3 years`,
      trends: [
        `Accelerating digital adoption across ${d.industry}`,
        `Growing demand for ${d.revModel}-based solutions`,
        `Regulatory tailwinds supporting market entry`,
        `Investor appetite for ${d.industry} disruptors at an all-time high`,
      ],
      competitors: [
        { name: 'Incumbent A', strength: 'Brand recognition', weakness: 'Legacy tech, slow iteration' },
        { name: 'Competitor B', strength: 'Price leadership', weakness: 'Poor customer support' },
        { name: 'Emerging Startup C', strength: 'UX-first design', weakness: 'Limited capital runway' },
      ],
    },

    revenueModel: {
      primary: d.revModel,
      description: `${d.name} will monetise primarily through a ${d.revModel} model, which aligns well with ${d.target} purchasing behaviour. This structure enables predictable recurring revenue and strong unit economics over time.`,
      streams: [
        { name: `Core ${d.revModel}`, pct: '65%' },
        { name: 'Premium upsells / Add-ons', pct: '20%' },
        { name: 'Professional Services', pct: '10%' },
        { name: 'Partnerships & Referrals', pct: '5%' },
      ],
    },

    marketingStrategy: {
      overview: `${d.name}'s go-to-market strategy focuses on rapid customer acquisition in ${d.location} before expanding regionally. The strategy combines digital-first tactics with community-led growth.`,
      channels: [
        { name: 'Content & SEO Marketing', desc: 'Position as thought leader in ' + d.industry },
        { name: 'Social Media & Influencers', desc: 'Targeted campaigns reaching ' + d.target },
        { name: 'Strategic Partnerships', desc: 'Channel alliances and co-marketing deals' },
        { name: 'Direct Sales Outreach', desc: 'SDR team targeting high-value accounts' },
        { name: 'Community Building', desc: 'Loyalty programme and referral incentives' },
      ],
      kpis: ['CAC < $80', 'LTV/CAC ratio > 4×', 'Monthly MRR growth ≥ 15%', 'NPS ≥ 50'],
    },

    financialPlan: {
      capital: capital,
      projections: [
        { year: 'Year 1', revenue: yr1Rev * 12, expenses: opex,       profit: profitY1 },
        { year: 'Year 2', revenue: yr2Rev * 12, expenses: opex * 1.4, profit: yr2Rev*12 - opex*1.4 },
        { year: 'Year 3', revenue: yr3Rev * 12, expenses: opex * 2.0, profit: yr3Rev*12 - opex*2.0 },
      ],
      breakdown: [
        { item: 'Product / Tech Development', pct: '35%' },
        { item: 'Marketing & Sales',          pct: '25%' },
        { item: 'Operations & Admin',         pct: '20%' },
        { item: 'Team & Recruitment',         pct: '15%' },
        { item: 'Legal & Compliance',         pct: '5%' },
      ],
      milestones: [
        { month: 'Month 1–3',  milestone: 'Finalise MVP, secure first 10 paying customers' },
        { month: 'Month 4–6',  milestone: 'Reach 100 customers, hire core team' },
        { month: 'Month 7–12', milestone: 'Achieve break-even, launch Version 2.0' },
        { month: 'Year 2',     milestone: 'Expand to 3 new markets, raise Series A' },
      ],
    },

    goals: d.goals,
    challenges: d.challenges,
  };
}

/** Render the generated plan into the DOM */
function renderPlan(plan, d) {
  const fmt = (n) => isNaN(n) ? 'TBD' : '$' + Math.round(n).toLocaleString();

  const html = `
    <!-- Header Card -->
    <div class="plan-header-card reveal visible">
      <div class="plan-header-top">
        <div class="plan-meta">
          <h2>${plan.name}</h2>
          <p><i class="fa-solid fa-file-lines"></i> Business Plan · ${plan.type} · ${plan.industry} · ${plan.date}</p>
        </div>
        <div class="plan-badge"><i class="fa-solid fa-circle-check"></i> Plan Generated</div>
      </div>
      <div class="plan-summary">${plan.executiveSummary}</div>
      <div class="plan-actions">
        <button class="btn btn-primary" onclick="window.print()"><i class="fa-solid fa-print"></i> Print Plan</button>
        <button class="btn btn-outline" onclick="copyPlan()"><i class="fa-solid fa-copy"></i> Copy Text</button>
        <a href="#generator" class="btn btn-outline"><i class="fa-solid fa-rotate-right"></i> Regenerate</a>
      </div>
    </div>

    <!-- 1. Business Description -->
    <div class="plan-section-card reveal visible">
      <div class="plan-section-header">
        <div class="plan-section-icon" style="background:linear-gradient(135deg,var(--accent),#6366f1)">
          <i class="fa-solid fa-building" style="color:#fff"></i>
        </div>
        <div><h3>Business Description</h3><p>Who you are and what you do</p></div>
      </div>
      <div class="plan-content">
        <p>${plan.businessDescription}</p>
        ${plan.goals ? `<div class="highlight-box"><strong>Business Goals:</strong> ${plan.goals}</div>` : ''}
        ${plan.challenges ? `<div class="highlight-box" style="border-color:rgba(245,158,11,.2);background:rgba(245,158,11,.06);"><strong>Known Challenges:</strong> ${plan.challenges}</div>` : ''}
      </div>
    </div>

    <!-- 2. Market Analysis -->
    <div class="plan-section-card reveal visible">
      <div class="plan-section-header">
        <div class="plan-section-icon" style="background:linear-gradient(135deg,#f59e0b,#ef4444)">
          <i class="fa-solid fa-chart-pie" style="color:#fff"></i>
        </div>
        <div><h3>Market Analysis</h3><p>Market size, trends, and competitive landscape</p></div>
      </div>
      <div class="plan-content">
        <p>${plan.marketAnalysis.overview}</p>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:16px 0;">
          ${[
            { label:'TAM', val:plan.marketAnalysis.tam },
            { label:'SAM', val:plan.marketAnalysis.sam },
            { label:'SOM', val:plan.marketAnalysis.som },
          ].map(s => `
            <div style="background:rgba(14,165,233,.07);border:1px solid rgba(14,165,233,.15);border-radius:8px;padding:14px;text-align:center;">
              <div style="font-size:.72rem;color:var(--accent);text-transform:uppercase;letter-spacing:.08em;margin-bottom:4px;">${s.label}</div>
              <div style="font-family:var(--font-head);font-weight:700;font-size:.95rem;color:var(--white);">${s.val}</div>
            </div>`).join('')}
        </div>
        <strong>Key Market Trends:</strong>
        <ul>${plan.marketAnalysis.trends.map(t => `<li>${t}</li>`).join('')}</ul>
        <strong>Competitive Landscape:</strong>
        <table class="fin-table" style="margin-top:8px;">
          <thead><tr><th>Competitor</th><th>Strength</th><th>Weakness</th></tr></thead>
          <tbody>${plan.marketAnalysis.competitors.map(c =>
            `<tr><td>${c.name}</td><td>${c.strength}</td><td>${c.weakness}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- 3. Revenue Model -->
    <div class="plan-section-card reveal visible">
      <div class="plan-section-header">
        <div class="plan-section-icon" style="background:linear-gradient(135deg,#10b981,#0ea5e9)">
          <i class="fa-solid fa-dollar-sign" style="color:#fff"></i>
        </div>
        <div><h3>Revenue Model</h3><p>How ${plan.name} makes money</p></div>
      </div>
      <div class="plan-content">
        <p>${plan.revenueModel.description}</p>
        <strong>Revenue Streams:</strong>
        <div style="margin-top:12px;display:flex;flex-direction:column;gap:8px;">
          ${plan.revenueModel.streams.map(s => `
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="flex:1;font-size:.88rem;">${s.name}</div>
              <div style="background:rgba(14,165,233,.1);color:var(--accent);font-weight:700;font-size:.82rem;padding:3px 10px;border-radius:50px;">${s.pct}</div>
              <div style="width:140px;background:rgba(255,255,255,.07);border-radius:50px;overflow:hidden;height:6px;">
                <div style="background:var(--accent);width:${s.pct};height:100%;border-radius:50px;"></div>
              </div>
            </div>`).join('')}
        </div>
      </div>
    </div>

    <!-- 4. Marketing Strategy -->
    <div class="plan-section-card reveal visible">
      <div class="plan-section-header">
        <div class="plan-section-icon" style="background:linear-gradient(135deg,#6366f1,#ec4899)">
          <i class="fa-solid fa-bullhorn" style="color:#fff"></i>
        </div>
        <div><h3>Marketing Strategy</h3><p>How to acquire and retain customers</p></div>
      </div>
      <div class="plan-content">
        <p>${plan.marketingStrategy.overview}</p>
        <strong>Go-to-Market Channels:</strong>
        <ul>${plan.marketingStrategy.channels.map(c => `<li><strong>${c.name}:</strong> ${c.desc}</li>`).join('')}</ul>
        <strong>Success KPIs:</strong>
        <div class="plan-tags">${plan.marketingStrategy.kpis.map(k => `<span class="plan-tag">${k}</span>`).join('')}</div>
      </div>
    </div>

    <!-- 5. Financial Plan -->
    <div class="plan-section-card reveal visible">
      <div class="plan-section-header">
        <div class="plan-section-icon" style="background:linear-gradient(135deg,var(--gold),#f97316)">
          <i class="fa-solid fa-coins" style="color:#fff"></i>
        </div>
        <div><h3>Financial Plan</h3><p>Projections, capital allocation & milestones</p></div>
      </div>
      <div class="plan-content">
        <p><strong>Initial Capital:</strong> ${fmt(plan.financialPlan.capital)}</p>
        <strong>3-Year Revenue Projections:</strong>
        <table class="fin-table">
          <thead><tr><th>Period</th><th>Revenue</th><th>Expenses</th><th>Net Profit</th></tr></thead>
          <tbody>
            ${plan.financialPlan.projections.map(p => `
              <tr>
                <td>${p.year}</td>
                <td style="color:var(--success)">${fmt(p.revenue)}</td>
                <td style="color:#ef4444">${fmt(p.expenses)}</td>
                <td style="color:${p.profit > 0 ? 'var(--success)' : '#ef4444'};font-weight:600;">${fmt(p.profit)}</td>
              </tr>`).join('')}
          </tbody>
        </table>
        <strong style="display:block;margin-top:20px;">Capital Allocation:</strong>
        <div style="margin-top:10px;display:flex;flex-direction:column;gap:7px;">
          ${plan.financialPlan.breakdown.map(b => `
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="flex:1;font-size:.87rem;color:var(--gray-300);">${b.item}</div>
              <div class="plan-tag gold">${b.pct}</div>
            </div>`).join('')}
        </div>
        <strong style="display:block;margin-top:20px;">Key Milestones:</strong>
        <table class="fin-table" style="margin-top:8px;">
          <thead><tr><th>Timeline</th><th>Milestone</th></tr></thead>
          <tbody>${plan.financialPlan.milestones.map(m =>
            `<tr><td style="white-space:nowrap">${m.month}</td><td>${m.milestone}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Disclaimer -->
    <p style="font-size:.78rem;color:var(--gray-500);text-align:center;margin-top:16px;">
      <i class="fa-solid fa-circle-info"></i>
      This plan was generated based on your inputs. Consult a professional advisor before making financial decisions.
      <a href="#generator" style="color:var(--accent);margin-left:6px;">Regenerate with AI API →</a>
    </p>
  `;

  const outputSection = document.getElementById('plan-output');
  document.getElementById('planWrapper').innerHTML = html;
  outputSection.style.display = 'block';

  setTimeout(() => {
    outputSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 200);
}

function copyPlan() {
  const text = document.getElementById('planWrapper').innerText;
  navigator.clipboard.writeText(text).then(() => {
    alert('Business plan copied to clipboard!');
  });
}

/* =============================================
   SMOOTH ANCHOR CLICK (close mobile menu)
============================================= */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', () => {
    if (document.getElementById('mobileMenu').classList.contains('open')) {
      toggleMenu();
    }
  });
});