// ─── LANDING PAGE ─────────────────────────────────────────────────────────────
function renderLanding() {
  return `
  <!-- HERO -->
  <section class="hero">
    <div class="hero-inner">
      <div class="hero-logo-tag">💧 WaterPrint — AI-Powered Water-Energy Nexus Tracker for Indian MSMEs</div>
      <h1 class="hero-headline">Know your water.<br><span class="accent-text">Cut your costs.</span><br>Stay compliant.</h1>
      <p class="hero-sub">The only platform auto-generating BRSR + CSDDD + ZLD compliance reports from real-time sensor data — at <strong>₹3,000/month.</strong></p>
      <div class="hero-ctas">
        <button class="btn btn-hero-primary btn-lg" onclick="openDemoModal()">📞 Book a Demo</button>
        <a href="#/dashboard" class="btn btn-hero-secondary btn-lg">View Dashboard Demo →</a>
      </div>
    </div>
  </section>

  <!-- STATS BAR -->
  <div class="stats-bar">
    <div class="stats-bar-inner">
      <div class="stat-item">
        <span class="stat-number" id="stat1">0</span>
        <span class="stat-label">Million gallons — India's daily textile water use</span>
      </div>
      <div class="stat-item">
        <span class="stat-number" id="stat2">0</span>
        <span class="stat-label">Million Indians facing extreme water stress</span>
      </div>
      <div class="stat-item">
        <span class="stat-number" id="stat3">₹0</span>
        <span class="stat-label">Cost of a manual CA water audit — WaterPrint replaces this</span>
      </div>
      <div class="stat-item">
        <span class="stat-number" id="stat4">₹0</span>
        <span class="stat-label">WaterPrint monthly subscription</span>
      </div>
    </div>
  </div>

  <!-- PROBLEM SECTION -->
  <div style="background:var(--surface-2);border-bottom:1px solid var(--border)">
    <div class="section">
      <div style="text-align:center;margin-bottom:48px">
        <div class="tag" style="margin-bottom:12px">THE PROBLEM</div>
        <div class="section-title" style="margin-bottom:0">Indian MSMEs face a triple crisis</div>
      </div>
      <div class="grid-3">
        <div class="problem-card">
          <div class="problem-icon">🌊</div>
          <h3 style="font-size:18px;font-weight:700;margin-bottom:10px;color:var(--primary)">Physical Water Crisis</h3>
          <p style="font-size:14px;color:var(--text-secondary);line-height:1.7">India has only <strong>4% of global freshwater</strong> for 16% of the world's population. Tirupur's dyeing industry alone consumes 90 million litres per day — unsustainably.</p>
        </div>
        <div class="problem-card">
          <div class="problem-icon">📋</div>
          <h3 style="font-size:18px;font-weight:700;margin-bottom:10px;color:var(--primary)">Compliance Pressure</h3>
          <p style="font-size:14px;color:var(--text-secondary);line-height:1.7">SEBI BRSR Core is scheduled to cascade water disclosure requirements to MSME suppliers from <strong>FY 2026–27</strong> onwards. Penalties can reach ₹25L+.</p>
        </div>
        <div class="problem-card">
          <div class="problem-icon">🌍</div>
          <h3 style="font-size:18px;font-weight:700;margin-bottom:10px;color:var(--primary)">Export Trade Risk</h3>
          <p style="font-size:14px;color:var(--text-secondary);line-height:1.7">EU CSDDD (in force July 2024) requires EU fashion brands to <strong>audit Indian suppliers'</strong> water and environmental data. Non-compliance = lost orders.</p>
        </div>
      </div>
    </div>
  </div>

  <!-- SOLUTION SECTION -->
  <div class="section">
    <div style="text-align:center;margin-bottom:48px">
      <div class="tag" style="margin-bottom:12px">OUR SOLUTION</div>
      <div class="section-title" style="margin-bottom:8px">Measure. Analyse. Report & Earn.</div>
      <div class="section-sub" style="margin:0 auto;text-align:center">A 3-step process that transforms raw water meter readings into certified compliance reports</div>
    </div>
    <div class="steps-flow" style="gap:16px">
      <div class="step-card">
        <div class="step-number">1</div>
        <h3 style="font-size:18px;font-weight:700;margin-bottom:12px;color:var(--primary)">Measure</h3>
        <p style="font-size:14px;color:var(--text-secondary);line-height:1.7">IoT sensors on water intake/discharge pipelines. WhatsApp meter-reading fallback — works in <strong>Hindi, Tamil, Gujarati</strong>. No smartphone required.</p>
      </div>
      <div class="step-card">
        <div class="step-number">2</div>
        <h3 style="font-size:18px;font-weight:700;margin-bottom:12px;color:var(--primary)">Analyse</h3>
        <p style="font-size:14px;color:var(--text-secondary);line-height:1.7">AI calculates <strong>Water-Energy Intensity (WEI)</strong> per kg of fabric / tonne of food processed. Benchmarks vs. CPCB norms and cluster peers in real-time.</p>
      </div>
      <div class="step-card">
        <div class="step-number">3</div>
        <h3 style="font-size:18px;font-weight:700;margin-bottom:12px;color:var(--primary)">Report & Earn</h3>
        <p style="font-size:14px;color:var(--text-secondary);line-height:1.7">Auto-generates <strong>BRSR Core, GRI 303, EU CSDDD, ZLD</strong> compliance reports. Register verified water savings for Green Credits.</p>
      </div>
    </div>
  </div>

  <!-- COMPARISON TABLE -->
  <div style="background:var(--surface-2);border-top:1px solid var(--border);border-bottom:1px solid var(--border)">
    <div class="section">
      <div style="text-align:center;margin-bottom:48px">
        <div class="tag" style="margin-bottom:12px">COMPARISON</div>
        <div class="section-title" style="margin-bottom:8px">Why WaterPrint?</div>
        <div class="section-sub" style="margin:0 auto;text-align:center">Purpose-built for Indian MSMEs, unlike enterprise tools priced for Fortune 500 companies</div>
      </div>
      <div class="comparison-table">
        <table>
          <thead>
            <tr>
              <th style="width:240px">Feature</th>
              <th class="highlight-col">💧 WaterPrint</th>
              <th>IBM Envizi</th>
              <th>Manual CA</th>
              <th>CPCB OCEMS</th>
              <th>GreenSutra</th>
            </tr>
          </thead>
          <tbody>
            ${[
              ['Real-time Water Tracking', 1,0,0,1,0],
              ['Energy-Water Nexus AI', 1,1,0,0,0],
              ['BRSR Core Water Report', 1,1,1,0,1],
              ['CSDDD Supplier Pack', 1,1,0,0,0],
              ['ZLD Compliance Monitor', 1,0,0,1,0],
              ['Green Credit Registration', 1,0,0,0,0],
              ['WhatsApp / Feature Phone', 1,0,0,0,0],
              ['Vernacular (Hindi/Tamil)', 1,0,0,0,0],
              ['India MSME Pricing (<₹10K)', 1,0,0,0,1],
            ].map(([label, ...vals]) => `
              <tr>
                <td>${label}</td>
                ${vals.map(v => `<td><span class="${v ? 'check' : 'cross'}">${v ? '✓' : '✗'}</span></td>`).join('')}
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <!-- PRICING SECTION -->
  <div class="section">
    <div style="text-align:center;margin-bottom:48px">
      <div class="tag" style="margin-bottom:12px">PRICING</div>
      <div class="section-title" style="margin-bottom:8px">Simple, transparent pricing</div>
      <div class="section-sub" style="margin:0 auto;text-align:center">No hidden fees. No annual lock-in. Start with WhatsApp.</div>
    </div>
    <div class="grid-3">
      <div class="pricing-card">
        <div class="tag" style="margin-bottom:16px">STARTER</div>
        <div>
          <span class="pricing-price">₹1,500</span><span class="pricing-period">–₹2,500 /month</span>
        </div>
        <div style="font-size:14px;color:var(--text-muted);margin:4px 0 20px">WhatsApp-Only Plan</div>
        <ul class="pricing-features">
          <li>Manual meter logging via WhatsApp</li>
          <li>AI-generated weekly reports</li>
          <li>BRSR Core water report</li>
          <li>Hindi/Tamil/Gujarati support</li>
          <li>No hardware required</li>
          <li>Benchmarking vs. cluster</li>
        </ul>
        <button class="btn btn-outline btn-full" onclick="openDemoModal()">Get Started</button>
      </div>

      <div class="pricing-card featured">
        <div class="tag" style="margin-bottom:16px;background:rgba(42,157,143,0.15);color:var(--accent)">MOST POPULAR</div>
        <div>
          <span class="pricing-price">₹3,000</span><span class="pricing-period">–₹8,000 /month</span>
        </div>
        <div style="font-size:14px;color:var(--text-muted);margin:4px 0 20px">IoT + SaaS Bundle</div>
        <ul class="pricing-features">
          <li>Everything in Starter, plus:</li>
          <li>IoT sensor installation (₹8K–15K one-time)</li>
          <li>Real-time dashboard</li>
          <li>Anomaly detection & alerts</li>
          <li>ZLD compliance monitor</li>
          <li>EU CSDDD supplier pack</li>
          <li>Green Credit registration</li>
        </ul>
        <button class="btn btn-accent btn-full" onclick="openDemoModal()">Book a Demo →</button>
      </div>

      <div class="pricing-card">
        <div class="tag" style="margin-bottom:16px">ENTERPRISE</div>
        <div>
          <span class="pricing-price">₹5L</span><span class="pricing-period">–₹20L /year</span>
        </div>
        <div style="font-size:14px;color:var(--text-muted);margin:4px 0 20px">Brand Data API</div>
        <ul class="pricing-features">
          <li>For listed companies & brands</li>
          <li>Supply-chain water data API</li>
          <li>Multi-factory aggregation</li>
          <li>CSDDD audit-ready supplier packs</li>
          <li>Custom SLAs & dedicated support</li>
          <li>White-label option available</li>
        </ul>
        <button class="btn btn-outline btn-full" onclick="openDemoModal()">Contact Sales</button>
      </div>
    </div>
  </div>

  <!-- FOOTER -->
  <footer class="footer">
    <div class="footer-logo">💧 WaterPrint</div>
    <div class="footer-sub">Team Carbon Dated · Enactus BITS Pilani</div>
    <div style="font-size:13px;opacity:0.6">carbondat@bits-pilani.ac.in · Pilani, Rajasthan</div>
  </footer>

  <script>
    // Count-up animation
    function countUp(el, target, prefix, suffix, duration) {
      let start = 0;
      const step = target / (duration / 16);
      const timer = setInterval(() => {
        start = Math.min(start + step, target);
        el.textContent = prefix + (target >= 1000 ? (start >= 1000 ? Math.round(start/1000)+'K' : Math.round(start)) : Math.round(start)) + suffix;
        if (start >= target) { el.textContent = prefix + (target >= 1000 ? target/1000+'K' : target) + suffix; clearInterval(timer); }
      }, 16);
    }
    const s1 = document.getElementById('stat1');
    const s2 = document.getElementById('stat2');
    const s3 = document.getElementById('stat3');
    const s4 = document.getElementById('stat4');
    if (s1) {
      // Animate to display as "425 Million", "600 Million"
      let n1 = 0, n2 = 0, n3 = 0, n4 = 0;
      const dur = 2000;
      const fps = 60;
      const frames = dur / (1000/fps);
      const t1 = 425, t2 = 600, t3 = 50, t4 = 3;
      let f = 0;
      const iv = setInterval(() => {
        f++;
        const prog = Math.min(f / frames, 1);
        const ease = 1 - Math.pow(1 - prog, 3);
        s1.textContent = Math.round(t1 * ease) + 'M';
        s2.textContent = Math.round(t2 * ease) + 'M';
        s3.textContent = '₹' + Math.round(t3 * ease) + 'K+';
        s4.textContent = '₹' + Math.round(t4 * ease) + 'K/mo';
        if (prog >= 1) {
          s1.textContent = '425M'; s2.textContent = '600M';
          s3.textContent = '₹50K+'; s4.textContent = '₹3K/mo';
          clearInterval(iv);
        }
      }, 1000/fps);
    }
  </script>
  `;
}
