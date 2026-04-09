// ─── IMPACT CALCULATOR ────────────────────────────────────────────────────────
function renderCalculator() {
  return `
  <div style="background:var(--bg);min-height:calc(100vh - 64px)">
    <div style="background:var(--white);border-bottom:1px solid var(--border);padding:40px 24px">
      <div style="max-width:900px;margin:0 auto;text-align:center">
        <div class="tag" style="margin-bottom:12px">FREE TOOL</div>
        <h1 style="font-size:36px;font-weight:800;color:var(--text-primary);margin-bottom:12px">Water Savings Impact Calculator</h1>
        <p style="font-size:17px;color:var(--text-secondary);max-width:560px;margin:0 auto">Estimate your monthly savings, compliance cost avoided, and Green Credits before signing up.</p>
      </div>
    </div>

    <div style="max-width:1100px;margin:0 auto;padding:40px 24px">
      <div class="calc-layout">

        <!-- INPUTS -->
        <div class="card">
          <div style="font-size:18px;font-weight:700;color:var(--primary);margin-bottom:24px">📋 Your Factory Details</div>

          <div class="form-group">
            <label class="calc-label" for="calc-industry">Industry Type</label>
            <select class="calc-input" id="calc-industry" onchange="updateCalc()">
              <option value="dyeing">Textile Dyeing</option>
              <option value="knitwear" selected>Knitwear Manufacturing</option>
              <option value="food">Food Processing</option>
            </select>
          </div>

          <div class="form-group">
            <label class="calc-label">Daily Water Usage (Litres)</label>
            <input type="range" class="calc-slider" id="calc-water" min="1000" max="500000" step="500" value="14000" oninput="updateCalc()">
            <span class="calc-slider-val" id="calc-water-val">14,000 L/day</span>
          </div>

          <div class="form-group">
            <label class="calc-label">Number of Workers</label>
            <input type="range" class="calc-slider" id="calc-workers" min="5" max="500" step="5" value="75" oninput="updateCalc()">
            <span class="calc-slider-val" id="calc-workers-val">75 workers</span>
          </div>

          <div class="form-group">
            <label class="calc-label">Monthly Water Bill (₹)</label>
            <input type="range" class="calc-slider" id="calc-bill" min="1000" max="500000" step="1000" value="42000" oninput="updateCalc()">
            <span class="calc-slider-val" id="calc-bill-val">₹42,000/month</span>
          </div>

          <div class="form-group">
            <label class="calc-label" for="calc-brsr">Currently BRSR-Exposed?</label>
            <select class="calc-input" id="calc-brsr" onchange="updateCalc()">
              <option value="no">No — not yet required</option>
              <option value="yes" selected>Yes — supplier to a listed company</option>
            </select>
          </div>

          <div class="form-group" style="margin-bottom:0">
            <label class="calc-label" for="calc-eu">Export to EU?</label>
            <select class="calc-input" id="calc-eu" onchange="updateCalc()">
              <option value="no">No</option>
              <option value="yes" selected>Yes — EU CSDDD applicable</option>
            </select>
          </div>
        </div>

        <!-- OUTPUTS -->
        <div class="calc-output">
          <div class="output-title">💡 Your Estimated Impact</div>

          <div class="output-metric">
            <div class="output-metric-label">Monthly Water Savings</div>
            <div class="output-metric-value accent" id="out-water">4,200 L (30%)</div>
          </div>

          <div class="output-metric">
            <div class="output-metric-label">Monthly Cost Saving (₹)</div>
            <div class="output-metric-value" id="out-cost">₹12,600</div>
          </div>

          <div class="output-metric">
            <div class="output-metric-label">Annual Compliance Cost Avoided</div>
            <div class="output-metric-value accent" id="out-compliance">₹75,000</div>
          </div>

          <div class="output-metric">
            <div class="output-metric-label">Green Credits Eligible / Year</div>
            <div class="output-metric-value" id="out-credits">8 credits</div>
          </div>

          <div class="plan-rec">
            <div class="plan-rec-label">RECOMMENDED PLAN</div>
            <div class="plan-rec-name" id="out-plan">IoT + SaaS Bundle — ₹3,000–8,000/month</div>
          </div>

          <div style="margin-top:24px">
            <div style="font-size:12px;opacity:0.7;margin-bottom:12px">ROI if you sign up today:</div>
            <div style="font-size:24px;font-weight:800;color:#6DDFD4" id="out-roi">4.2× monthly</div>
          </div>

          <button class="btn btn-accent btn-full" style="margin-top:24px;font-size:15px;padding:14px" onclick="openDemoModal()">Get Started — Book Demo →</button>
          <div style="font-size:12px;opacity:0.65;text-align:center;margin-top:12px">No commitment required · Free setup consultation</div>
        </div>

      </div>

      <div style="margin-top:40px;text-align:center">
        <div style="font-size:12px;color:var(--text-muted)">* Estimates based on CPCB industry benchmarks and anonymised MSME performance data. Actual results vary by process and implementation.</div>
      </div>
    </div>
  </div>
  `;
}

function bindCalculator() {
  updateCalc();
}

function updateCalc() {
  const water = parseInt(document.getElementById('calc-water')?.value || 14000);
  const workers = parseInt(document.getElementById('calc-workers')?.value || 75);
  const bill = parseInt(document.getElementById('calc-bill')?.value || 42000);
  const brsr = document.getElementById('calc-brsr')?.value || 'yes';
  const eu = document.getElementById('calc-eu')?.value || 'yes';

  // Update slider display values
  const wv = document.getElementById('calc-water-val');
  const wkv = document.getElementById('calc-workers-val');
  const bv = document.getElementById('calc-bill-val');
  if (wv) wv.textContent = water.toLocaleString('en-IN') + ' L/day';
  if (wkv) wkv.textContent = workers + ' workers';
  if (bv) bv.textContent = '₹' + bill.toLocaleString('en-IN') + '/month';

  // Calculate outputs
  const savePct = water > 50000 ? 0.28 : water > 10000 ? 0.22 : 0.15;
  const waterSaved = Math.round(water * 30 * savePct);
  const costSaved = Math.round(bill * savePct);

  let complianceCost = 50000;
  if (brsr === 'yes') complianceCost += 30000;
  if (eu === 'yes') complianceCost += 50000;
  if (workers > 100) complianceCost += 30000;

  const credits = Math.round(waterSaved / 1000000 * 1000 * 12) || Math.round(waterSaved / 500000 * 8);
  const creditsDisp = Math.max(2, Math.min(credits, 80));

  const plan = water < 5000 ? 'WhatsApp-Only Plan — ₹1,500–2,500/month' : 'IoT + SaaS Bundle — ₹3,000–8,000/month';
  const planCost = water < 5000 ? 2000 : 5000;
  const roi = ((costSaved / planCost) + (complianceCost / 12 / planCost)).toFixed(1);

  // Update outputs
  const ow = document.getElementById('out-water');
  const oc = document.getElementById('out-cost');
  const ocomp = document.getElementById('out-compliance');
  const ocr = document.getElementById('out-credits');
  const op = document.getElementById('out-plan');
  const oroi = document.getElementById('out-roi');

  if (ow) ow.textContent = waterSaved.toLocaleString('en-IN') + ' L (' + Math.round(savePct * 100) + '%)';
  if (oc) oc.textContent = '₹' + costSaved.toLocaleString('en-IN');
  if (ocomp) ocomp.textContent = '₹' + complianceCost.toLocaleString('en-IN');
  if (ocr) ocr.textContent = creditsDisp + ' credits';
  if (op) op.textContent = plan;
  if (oroi) oroi.textContent = roi + '× monthly';
}
