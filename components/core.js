// ─── NAV ─────────────────────────────────────────────────────────────────────
function renderNav(activePage) {
  const pages = [
    { href: '#/', label: 'Home' },
    { href: '#/dashboard', label: 'Dashboard' },
    { href: '#/whatsapp-demo', label: 'WhatsApp Demo' },
    { href: '#/calculator', label: 'Calculator' },
  ];
  return `
  <nav class="navbar">
    <div class="navbar-inner">
      <a href="#/" class="logo">
        <div class="logo-mark">💧</div>
        WaterPrint
      </a>
      <ul class="nav-links">
        ${pages.map(p => `<li><a href="${p.href}" class="${activePage === p.href ? 'active' : ''}">${p.label}</a></li>`).join('')}
        <li><a href="#/" class="nav-cta btn" onclick="openDemoModal()">Book a Demo</a></li>
      </ul>
    </div>
  </nav>`;
}

// ─── DEMO MODAL ───────────────────────────────────────────────────────────────
function openDemoModal() {
  document.getElementById('demo-modal').classList.add('open');
}
function closeDemoModal() {
  document.getElementById('demo-modal').classList.remove('open');
}
function submitDemo(e) {
  e.preventDefault();
  document.getElementById('demo-form').style.display = 'none';
  document.getElementById('demo-success').classList.add('show');
  setTimeout(() => {
    closeDemoModal();
    document.getElementById('demo-form').style.display = 'flex';
    document.getElementById('demo-success').classList.remove('show');
    document.getElementById('demo-form').reset();
  }, 3000);
}

// ─── REPORT MODAL ─────────────────────────────────────────────────────────────
function openReportModal(type) {
  const titles = {
    brsr: 'BRSR Core Water Footprint Report',
    gri: 'GRI 303 Water Disclosure Pack',
    csddd: 'EU CSDDD Supplier Assessment Draft',
    cpcb: 'CPCB Form V — ZLD Compliance Report'
  };
  document.getElementById('report-modal-title').textContent = titles[type] || 'Compliance Report';
  document.getElementById('report-modal').classList.add('open');
}
function closeReportModal() {
  document.getElementById('report-modal').classList.remove('open');
}
function openDemoModal() {
  document.getElementById('demo-modal').classList.add('open');
}

// ─── ROUTER ───────────────────────────────────────────────────────────────────
const routes = {
  '/': renderLanding,
  '/dashboard': renderDashboard,
  '/whatsapp-demo': renderWhatsapp,
  '/calculator': renderCalculator,
};

function navigate() {
  const hash = window.location.hash.replace('#', '') || '/';
  const route = routes[hash] || routes['/'];
  document.getElementById('app').innerHTML =
    renderNav('#' + hash) + route() + renderModals();
  bindEvents(hash);
  window.scrollTo(0, 0);

  // re-init charts after DOM insert
  if (hash === '/dashboard') {
    initDashboardCharts();
    bindDashboardTabs();
  }
  if (hash === '/calculator') {
    bindCalculator();
  }
  if (hash === '/whatsapp-demo') {
    bindWhatsapp();
  }
}

window.addEventListener('hashchange', navigate);
window.addEventListener('load', navigate);

function bindEvents(hash) {
  // close modals on overlay click
  document.querySelectorAll('.modal-overlay').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); });
  });
  // demo form
  const df = document.getElementById('demo-form');
  if (df) df.addEventListener('submit', submitDemo);
}

// ─── MODALS ───────────────────────────────────────────────────────────────────
function renderModals() {
  return `
  <!-- Demo Modal -->
  <div class="modal-overlay" id="demo-modal">
    <div class="modal-box" style="max-width:460px">
      <div class="modal-header">
        <div>
          <div style="font-size:18px;font-weight:700;color:var(--primary)">Book a Demo</div>
          <div style="font-size:13px;color:var(--text-muted);margin-top:4px">Our team will reach you within 24 hours</div>
        </div>
        <button class="modal-close" onclick="closeDemoModal()">✕</button>
      </div>
      <div class="modal-body">
        <form class="demo-form" id="demo-form" style="display:flex;flex-direction:column;gap:16px">
          <div>
            <label class="form-label">Your Name *</label>
            <input class="form-inp" type="text" placeholder="Ravi Sharma" required>
          </div>
          <div>
            <label class="form-label">Phone Number *</label>
            <input class="form-inp" type="tel" placeholder="+91 98765 43210" required>
          </div>
          <div>
            <label class="form-label">Factory Name *</label>
            <input class="form-inp" type="text" placeholder="e.g. Ravi Textiles, Tirupur" required>
          </div>
          <div>
            <label class="form-label">Industry</label>
            <select class="form-inp">
              <option>Textile Dyeing</option>
              <option>Knitwear</option>
              <option>Food Processing</option>
              <option>Other</option>
            </select>
          </div>
          <button type="submit" class="btn btn-primary btn-full" style="margin-top:8px">Request Demo →</button>
        </form>
        <div class="success-msg" id="demo-success">
          <div style="font-size:48px;margin-bottom:12px">✅</div>
          <div style="font-size:18px;font-weight:700;color:var(--primary);margin-bottom:8px">Request Received!</div>
          <div style="font-size:14px;color:var(--text-secondary)">Our team will call you within 24 hours. Prepare your water meter readings!</div>
        </div>
      </div>
    </div>
  </div>

  <!-- Report Modal -->
  <div class="modal-overlay" id="report-modal">
    <div class="modal-box">
      <div class="modal-header">
        <div>
          <div style="font-size:17px;font-weight:700;color:var(--primary)" id="report-modal-title">BRSR Core Water Footprint Report</div>
          <div style="font-size:13px;color:var(--text-muted);margin-top:4px">Preview — Auto-generated from IoT sensor data</div>
        </div>
        <button class="modal-close" onclick="closeReportModal()">✕</button>
      </div>
      <div class="modal-body" style="padding:0">
        <div class="report-doc">
          <div class="report-doc-header">
            <div>
              <div class="report-watermark">💧 WaterPrint</div>
              <div class="report-doc-title">BRSR Core Water Disclosure · FY 2025–26</div>
            </div>
            <div style="text-align:right;font-size:13px;opacity:0.85">
              <div style="font-weight:700">Report ID: WP-2526-RT-001</div>
              <div>Generated: 09 Apr 2026</div>
              <div>Status: ✅ Verified</div>
            </div>
          </div>
          <div class="report-meta">
            <div class="report-meta-item"><strong>Company</strong>Ravi Textiles Pvt. Ltd.</div>
            <div class="report-meta-item"><strong>Location</strong>Tirupur, Tamil Nadu — 641 604</div>
            <div class="report-meta-item"><strong>Industry</strong>Knitwear Manufacturing (NIC: 1410)</div>
            <div class="report-meta-item"><strong>Data Source</strong>IoT Sensors + ETP Flow Meters</div>
          </div>
          <div class="report-section">
            <div class="report-section-title">Section A — Water Withdrawal by Source</div>
            <table class="report-table">
              <thead><tr><th>Parameter</th><th>Value</th><th>Unit</th><th>BRSR Ref.</th></tr></thead>
              <tbody>
                <tr><td>Groundwater Withdrawal</td><td>12,400</td><td>L/day</td><td>BRSR-W1a</td></tr>
                <tr><td>Municipal Supply</td><td>1,800</td><td>L/day</td><td>BRSR-W1b</td></tr>
                <tr><td>Total Water Withdrawal</td><td>14,200</td><td>L/day</td><td>BRSR-W1</td></tr>
                <tr><td>Water Intensity</td><td>185</td><td>L/kg fabric</td><td>BRSR-W2</td></tr>
                <tr><td>Water Discharge (ETP)</td><td>5,200</td><td>L/day</td><td>BRSR-W3</td></tr>
                <tr><td>Water Recycled / Reused</td><td>3,180</td><td>L/day (61%)</td><td>BRSR-W4</td></tr>
                <tr><td>Net Water Consumption</td><td>11,020</td><td>L/day</td><td>BRSR-W5</td></tr>
              </tbody>
            </table>
          </div>
          <div class="report-section">
            <div class="report-section-title">Section B — Compliance Checklist</div>
            <ul class="check-list">
              <li>Water withdrawal data collected from primary metering (≥ 90 days)</li>
              <li>Water intensity benchmarked against CPCB sector norms</li>
              <li>ETP discharge within prescribed CPCB Class C limits</li>
              <li>Water recycling ratio reported per GRI 303-3 methodology</li>
              <li>Board resolution for water policy available on record</li>
            </ul>
          </div>
          <div class="report-section" style="border-bottom:none">
            <div style="text-align:center"><canvas id="report-chart" width="200" height="80"></canvas></div>
          </div>
          <div class="report-footer">
            This report meets SEBI BRSR Core Industry Standards (Dec 2024) requirements for water intensity disclosure.
            Auto-generated by WaterPrint v2.1 · Ravi Textiles · For audit submission use only.
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <button class="btn btn-ghost btn-sm" onclick="closeReportModal()">Close</button>
        <button class="btn btn-outline-accent btn-sm" onclick="alert('Sent to auditor@ravitext.in ✓')">Send to Auditor</button>
        <button class="btn btn-accent btn-sm" onclick="alert('Downloading PDF... (demo)')">⬇ Download PDF</button>
      </div>
    </div>
  </div>
  `;
}
