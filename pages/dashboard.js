// ─── DASHBOARD ─────────────────────────────────────────────────────────────────
function renderDashboard() {
  return `
  <div class="dashboard-header">
    <div class="dashboard-header-inner">
      <div class="factory-info">
        <div class="factory-name">Ravi Textiles, Tirupur</div>
        <div class="factory-sub">Knitwear Manufacturing · Tamil Nadu · Unit ID: RT-TRP-042</div>
      </div>
      <div class="tab-group" role="tablist">
        <button class="tab-btn active" id="tab-live" onclick="switchTab('live')">📡 Live View</button>
        <button class="tab-btn" id="tab-bench" onclick="switchTab('bench')">📊 Benchmarking</button>
        <button class="tab-btn" id="tab-comply" onclick="switchTab('comply')">📋 Compliance</button>
      </div>
      <span class="badge badge-warning" style="flex-shrink:0">⚠️ ZLD: Review Needed</span>
    </div>
  </div>

  <div class="dashboard-body">

    <!-- TAB A: LIVE VIEW -->
    <div class="tab-panel active" id="panel-live">

      <!-- KPI Cards -->
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">💧 Today's Water Usage</div>
          <div class="kpi-value">14,200 <span style="font-size:15px;font-weight:500">L</span></div>
          <div class="kpi-sub">Target: 12,000 L</div>
          <div class="kpi-status red">▲ 18% above target</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">⚡ Water-Energy Intensity</div>
          <div class="kpi-value">185 <span style="font-size:15px;font-weight:500">L/kg</span></div>
          <div class="kpi-sub">CPCB Best Practice: ≤150 L/kg</div>
          <div class="kpi-status amber">⚠ 23% above benchmark</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">🔌 Pump Energy Draw</div>
          <div class="kpi-value">42 <span style="font-size:15px;font-weight:500">kWh</span></div>
          <div class="kpi-sub">Est. cost today: ₹336</div>
          <div class="kpi-status amber">↗ Normal range</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">♻️ ETP Recycling Ratio</div>
          <div class="kpi-value">61<span style="font-size:15px;font-weight:500">%</span></div>
          <div class="kpi-sub">ZLD Target: ≥80%</div>
          <div class="kpi-status red">▼ 19% below ZLD target</div>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 360px;gap:20px;margin-bottom:24px">
        <!-- LEFT: Heatmap + Chart -->
        <div style="display:flex;flex-direction:column;gap:20px">

          <!-- Heatmap -->
          <div class="card">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
              <div style="font-weight:700;font-size:15px;color:var(--text-primary)">🏭 Factory Floor — Live Zones</div>
              <span class="badge badge-danger" id="live-badge" style="cursor:default"><span class="pulse-dot" style="display:inline-block;margin-right:4px"></span>Live</span>
            </div>
            <div class="heatmap-container">
              <div class="heatmap-grid">
                <div class="heatmap-zone red" onclick="showZoneInfo('Dyeing Zone','⚠️ Critical','8,200 L/hr','7,100','Critical — flush meter spike detected')">
                  <div class="zone-name">Dyeing Zone</div>
                  <div class="zone-metric">8,200</div>
                  <div class="zone-unit">L/hr · CRITICAL</div>
                </div>
                <div class="heatmap-zone amber" onclick="showZoneInfo('Washing Zone','⚠ Elevated','2,100 L/hr','1,950','Elevated — 7% above hourly average')">
                  <div class="zone-name">Washing Zone</div>
                  <div class="zone-metric">2,100</div>
                  <div class="zone-unit">L/hr · ELEVATED</div>
                </div>
                <div class="heatmap-zone green" onclick="showZoneInfo('ETP Plant','✓ Normal','1,400 L/hr','1,380','Operating normally')">
                  <div class="zone-name">ETP Plant</div>
                  <div class="zone-metric">1,400</div>
                  <div class="zone-unit">L/hr · NORMAL</div>
                </div>
                <div class="heatmap-zone green" onclick="showZoneInfo('Boilers','✓ Normal','980 L/hr','940','Operating normally — steam generation on target')">
                  <div class="zone-name">Boilers</div>
                  <div class="zone-metric">980</div>
                  <div class="zone-unit">L/hr · NORMAL</div>
                </div>
                <div class="heatmap-zone amber" onclick="showZoneInfo('Cooling Tower','⚠ Blowdown loss','920 L/hr','830','Blowdown water not being captured — 800 L/day recoverable')">
                  <div class="zone-name">Cooling Tower</div>
                  <div class="zone-metric">920</div>
                  <div class="zone-unit">L/hr · ELEVATED</div>
                </div>
                <div class="heatmap-zone green" onclick="showZoneInfo('Utilities','✓ Normal','600 L/hr','610','Operating normally')">
                  <div class="zone-name">Utilities</div>
                  <div class="zone-metric">600</div>
                  <div class="zone-unit">L/hr · NORMAL</div>
                </div>
              </div>
              <div id="zone-tooltip" class="tooltip-popup"></div>
            </div>
          </div>

          <!-- Line Chart -->
          <div class="card">
            <div style="font-weight:700;font-size:15px;color:var(--text-primary);margin-bottom:16px">📈 7-Day Water Usage vs. Target</div>
            <canvas id="usage-chart" height="180"></canvas>
          </div>

        </div>

        <!-- RIGHT: Alerts -->
        <div class="alerts-panel">
          <div class="alerts-header">
            <div style="font-weight:700;font-size:15px;color:var(--text-primary)">🚨 Active Alerts</div>
            <span class="badge badge-danger">3 Active</span>
          </div>
          <div class="alert-item">
            <div class="alert-icon">🔴</div>
            <div>
              <div class="alert-title" style="color:var(--danger)">HIGH · 11:42 AM</div>
              <div class="alert-body">Flush meter spike in <strong>Dyeing Zone</strong> — possible hidden leak. 340 L abnormal discharge detected.</div>
              <button class="btn btn-sm btn-ghost" style="margin-top:8px;font-size:12px">Investigate →</button>
            </div>
          </div>
          <div class="alert-item">
            <div class="alert-icon">🟡</div>
            <div>
              <div class="alert-title" style="color:var(--warning)">MEDIUM · Ongoing</div>
              <div class="alert-body">Dye bath replaced <strong>12 times this week</strong> — all single-use. Reusing each once saves <strong>4,800 L/week.</strong></div>
              <button class="btn btn-sm btn-ghost" style="margin-top:8px;font-size:12px">See Recommendation →</button>
            </div>
          </div>
          <div class="alert-item">
            <div class="alert-icon">🟢</div>
            <div>
              <div class="alert-title" style="color:var(--success)">INFO</div>
              <div class="alert-body">Cooling tower blowdown not captured — est. <strong>800 L/day recoverable</strong> (₹2,400/month potential).</div>
            </div>
          </div>
        </div>
      </div>

      <!-- AI Recommendations (scrollable) -->
      <div class="card" style="margin-bottom:24px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
          <div style="font-weight:700;font-size:15px;color:var(--text-primary)">🤖 AI Recommendations</div>
          <span class="badge badge-info">4 opportunities</span>
        </div>
        <div class="reco-scroll-wrapper">
          <div class="reco-cards-row">

            <div class="reco-card">
              <div class="reco-title">💧 Dye Bath Reuse Opportunity</div>
              <p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px">12 single-use dye bath cycles detected this week. Reusing each bath once more:</p>
              <div class="reco-metric">💧 Water saved: <strong>4,800 L/week</strong></div>
              <div class="reco-metric">⚡ Energy saved: <strong>180 kWh/week → ₹14,400/mo</strong></div>
              <div class="reco-metric">♻️ ZLD impact: <strong>30% less ETP load</strong></div>
              <div class="reco-metric">🟢 Difficulty: <strong>Low — no equipment needed</strong></div>
              <div class="reco-actions">
                <button class="btn-implementing" onclick="markImplementing(this)">✓ Implementing</button>
                <button class="btn-remind" onclick="remindLater(this)">⏰ Remind Later</button>
              </div>
            </div>

            <div class="reco-card">
              <div class="reco-title">⚡ Counter-Current Washing</div>
              <p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px">Reverse-flow rinse water through wash stages to reuse cleaner water first:</p>
              <div class="reco-metric">💧 Water saved: <strong>30–50% in rinse cycles</strong></div>
              <div class="reco-metric">💰 Cost: <strong>Zero — pipe rerouting only</strong></div>
              <div class="reco-metric">📅 Implementation: <strong>2–3 days</strong></div>
              <div class="reco-metric">🟡 Difficulty: <strong>Medium</strong></div>
              <div class="reco-actions">
                <button class="btn-implementing" onclick="markImplementing(this)">✓ Implementing</button>
                <button class="btn-remind" onclick="remindLater(this)">⏰ Remind Later</button>
              </div>
            </div>

            <div class="reco-card">
              <div class="reco-title">🔌 VFD on Pump Motors</div>
              <p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px">Variable Frequency Drives match pump speed to actual flow demand:</p>
              <div class="reco-metric">⚡ Pump energy reduction: <strong>30–50%</strong></div>
              <div class="reco-metric">💰 Estimated saving: <strong>₹8,200/month</strong></div>
              <div class="reco-metric">📅 Payback: <strong>14 months</strong></div>
              <div class="reco-metric">🔴 Difficulty: <strong>Requires installer</strong></div>
              <div class="reco-actions">
                <button class="btn-implementing" onclick="markImplementing(this)">✓ Implementing</button>
                <button class="btn-remind" onclick="alert('Reminder set for Monday!')">💬 Get Quote</button>
              </div>
            </div>

            <div class="reco-card">
              <div class="reco-title">🌡️ Heat Recovery from Hot Effluent</div>
              <p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px">Recapture thermal energy from 60–80°C dye bath discharge before ETP:</p>
              <div class="reco-metric">🌡️ Heat recovery: <strong>60–70% thermal energy</strong></div>
              <div class="reco-metric">⚡ Reduces: <strong>Water heating energy & time</strong></div>
              <div class="reco-metric">💰 Estimated saving: <strong>₹6,800/month</strong></div>
              <div class="reco-metric">🟡 Difficulty: <strong>Medium — heat exchanger needed</strong></div>
              <div class="reco-actions">
                <button class="btn-implementing" onclick="markImplementing(this)">✓ Implementing</button>
                <button class="btn-remind" onclick="remindLater(this)">⏰ Remind Later</button>
              </div>
            </div>

          </div>
        </div>
      </div>

      <!-- WhatsApp Summary Bubble -->
      <div class="card">
        <div style="font-weight:700;font-size:15px;color:var(--text-primary);margin-bottom:16px">📱 WhatsApp Daily Summary</div>
        <div class="wa-bubble-wrapper">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:16px">
            <div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--accent),var(--primary));display:flex;align-items:center;justify-content:center;font-size:16px;color:white">🌊</div>
            <div>
              <div style="font-size:13px;font-weight:700;color:#00A884">WaterPrint Bot 🌊</div>
              <div style="font-size:11px;color:#999">Daily Report · 7:00 AM</div>
            </div>
          </div>
          <div class="wa-bubble">
            <div class="wa-header">WaterPrint Daily | Ravi Textiles</div>
            <div>Yesterday: <strong>14,200 L used</strong> | Target: 12,000 L</div>
            <div style="margin-top:8px;color:#D97706">⚠️ You used 18% more than usual — dye bath was replaced at 11am. Consider reusing it once more today.</div>
            <div style="margin-top:8px;color:#059669">💡 Tip: Recovering your cooling tower blowdown could save ~800 L/day = ₹2,400/month.</div>
            <div style="margin-top:8px;font-size:12px;color:#666">ZLD Status: 61% ⚠️ | Energy: 42 kWh (₹336)</div>
            <div class="wa-time">✓✓ Delivered · 20:55</div>
          </div>
        </div>
      </div>
    </div>

    <!-- TAB B: BENCHMARKING -->
    <div class="tab-panel" id="panel-bench">
      <div style="font-size:18px;font-weight:700;color:var(--text-primary);margin-bottom:4px">How Ravi Textiles compares to Tirupur Knitwear Cluster</div>
      <div style="font-size:14px;color:var(--text-muted);margin-bottom:24px">127 units · Data as of April 2026</div>

      <div style="display:grid;grid-template-columns:300px 1fr;gap:24px;margin-bottom:24px">
        <!-- Gauge -->
        <div class="card" style="text-align:center">
          <div style="font-weight:700;margin-bottom:16px;font-size:14px;color:var(--text-secondary)">WATER-ENERGY INTENSITY</div>
          <div class="gauge-wrapper">
            <canvas id="gauge-chart" width="260" height="160"></canvas>
            <div class="gauge-center-text">
              <div style="font-size:30px;font-weight:800;color:var(--primary)">185</div>
              <div style="font-size:12px;color:var(--text-muted)">L/kg fabric</div>
            </div>
          </div>
          <div style="margin-top:16px;display:flex;flex-direction:column;gap:8px;font-size:13px">
            <div style="display:flex;align-items:center;gap:8px;justify-content:center">
              <div style="width:12px;height:12px;border-radius:50%;background:#EF4444"></div>
              <span>Your rate: <strong>185 L/kg</strong></span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;justify-content:center">
              <div style="width:12px;height:12px;border-radius:50%;background:#F59E0B"></div>
              <span>Cluster median: <strong>160 L/kg</strong></span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;justify-content:center">
              <div style="width:12px;height:12px;border-radius:50%;background:#22C55E"></div>
              <span>CPCB best: <strong>≤150 L/kg</strong></span>
            </div>
          </div>
          <div style="margin-top:16px;background:var(--bg);border-radius:8px;padding:12px;font-size:13px;color:var(--danger);font-weight:600">
            You spend ₹1.8 more per kg<br>than the cluster average
          </div>
        </div>

        <!-- Bar Chart -->
        <div class="card">
          <div style="font-weight:700;font-size:15px;color:var(--text-primary);margin-bottom:16px">Performance vs. Cluster Median</div>
          <canvas id="bench-chart" height="260"></canvas>
        </div>
      </div>

      <!-- Leaderboard -->
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
        <div class="card">
          <div style="font-weight:700;font-size:15px;margin-bottom:16px;color:var(--text-primary)">🏆 Cluster Leaderboard — Top Performers</div>
          <div>
            ${[
              ['Factory A', '131 L/kg', '↓ Improving', true, '#22C55E'],
              ['Factory B', '144 L/kg', '→ Stable', true, '#22C55E'],
              ['Factory C', '152 L/kg', '↓ Improving', true, '#F59E0B'],
              ['Ravi Textiles', '185 L/kg', '↑ Worsening', false, '#EF4444'],
              ['Factory E', '198 L/kg', '→ Stable', true, '#EF4444'],
            ].map(([name, score, trend, hide, col], i) => `
              <div class="leaderboard-row ${name === 'Ravi Textiles' ? 'highlight' : ''}">
                <div class="rank-num" style="color:${i < 2 ? '#F59E0B' : 'var(--text-muted)'}">
                  ${i < 2 ? '🥇🥈'.split('').slice(i*2, i*2+2).join('') : '#' + (i+1)}
                </div>
                <div class="rank-name">${name}${name === 'Ravi Textiles' ? ' 📍' : ''}</div>
                <div class="rank-score" style="color:${col}">${score}</div>
                <div style="font-size:12px;color:var(--text-muted)">${trend}</div>
                ${name !== 'Ravi Textiles' ? '<span class="badge badge-success" style="font-size:11px">✓ ZLD</span>' : '<span class="badge badge-warning" style="font-size:11px">⚠️ ZLD</span>'}
              </div>
            `).join('')}
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:16px">
          <div class="savings-card">
            <div style="font-size:13px;color:var(--text-muted);margin-bottom:8px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em">If you reach cluster median (160 L/kg)</div>
            <div style="font-size:28px;font-weight:800;color:var(--accent)">Save ₹47,000/month</div>
            <div style="font-size:14px;color:var(--text-secondary);margin-top:4px">+ 28,000 L/month water reduction</div>
            <div style="margin-top:12px">
              <div class="progress-bar-wrapper"><div class="progress-bar-fill accent" style="width:65%"></div></div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:4px">65% of the way there</div>
            </div>
          </div>
          <div class="savings-card" style="background:linear-gradient(135deg,rgba(27,79,138,0.06),var(--white));border-color:rgba(27,79,138,0.25)">
            <div style="font-size:13px;color:var(--text-muted);margin-bottom:8px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em">If you reach CPCB best practice (≤150 L/kg)</div>
            <div style="font-size:28px;font-weight:800;color:var(--primary)">Save ₹1.1L/month</div>
            <div style="font-size:14px;color:var(--text-secondary);margin-top:4px">+ 56,000 L/month water reduction</div>
            <div style="margin-top:12px">
              <div class="progress-bar-wrapper"><div class="progress-bar-fill primary" style="width:35%"></div></div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:4px">35% of the way there</div>
            </div>
          </div>
          <div class="card" style="background:linear-gradient(135deg,var(--primary-dark),var(--primary));color:white;border:none">
            <div style="font-size:13px;opacity:0.8;margin-bottom:8px">🌱 Green Credit Potential</div>
            <div style="font-size:22px;font-weight:800">12 credits/year</div>
            <div style="font-size:13px;opacity:0.8;margin-top:4px">Based on 6.2 ML projected savings</div>
            <button class="btn btn-sm" style="background:rgba(255,255,255,0.2);color:white;border:1px solid rgba(255,255,255,0.4);margin-top:12px" onclick="alert('Registering for Green Credit Programme...')">Register Now →</button>
          </div>
        </div>
      </div>
    </div>

    <!-- TAB C: COMPLIANCE -->
    <div class="tab-panel" id="panel-comply">

      <!-- Status Cards -->
      <div class="grid-3" style="margin-bottom:28px">
        <div class="compliance-status-card">
          <div class="compliance-icon">🟡</div>
          <div class="compliance-title">SEBI BRSR Core — Water Footprint</div>
          <div><span class="badge badge-warning">In Progress</span></div>
          <div class="compliance-deadline">📅 FY 2026–27 deadline</div>
          <div style="margin-top:4px"><div class="progress-bar-wrapper"><div class="progress-bar-fill warning" style="width:75%"></div></div><div style="font-size:12px;color:var(--text-muted);margin-top:4px">75% data collected</div></div>
        </div>
        <div class="compliance-status-card">
          <div class="compliance-icon">🔴</div>
          <div class="compliance-title">EU CSDDD Supplier Assessment</div>
          <div><span class="badge badge-danger">Not Started</span></div>
          <div class="compliance-deadline">📅 Audit expected 2028</div>
          <div style="margin-top:4px"><div class="progress-bar-wrapper"><div class="progress-bar-fill danger" style="width:28%"></div></div><div style="font-size:12px;color:var(--text-muted);margin-top:4px">28% data complete</div></div>
        </div>
        <div class="compliance-status-card">
          <div class="compliance-icon">🟡</div>
          <div class="compliance-title">CPCB ZLD Compliance Monitor</div>
          <div><span class="badge badge-warning">Partial</span></div>
          <div class="compliance-deadline">ETP recycling: 61% · Target: ≥80%</div>
          <div style="margin-top:4px"><div class="progress-bar-wrapper"><div class="progress-bar-fill warning" style="width:61%"></div></div><div style="font-size:12px;color:var(--text-muted);margin-top:4px">61% recycling rate</div></div>
        </div>
      </div>

      <!-- BRSR Section -->
      <div class="card" style="margin-bottom:20px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
          <div>
            <div style="font-weight:700;font-size:16px;color:var(--primary)">📄 BRSR Core Water Footprint Report</div>
            <div style="font-size:13px;color:var(--text-muted)">Auto-populated from IoT sensor data · FY 2025–26</div>
          </div>
          <button class="btn btn-accent btn-sm" onclick="openReportModal('brsr')">⬇ Download BRSR Report</button>
        </div>
        <table class="report-table">
          <thead><tr><th>Parameter</th><th>Value</th><th>Unit</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>Water withdrawal — groundwater</td><td>12,400</td><td>L/day</td><td><span class="badge badge-success">✓ Reported</span></td></tr>
            <tr><td>Water withdrawal — municipal</td><td>1,800</td><td>L/day</td><td><span class="badge badge-success">✓ Reported</span></td></tr>
            <tr><td>Water intensity (WEI)</td><td>185</td><td>L/kg fabric</td><td><span class="badge badge-warning">⚠ Above CPCB norm</span></td></tr>
            <tr><td>Water discharge (ETP treated)</td><td>5,200</td><td>L/day</td><td><span class="badge badge-success">✓ Reported</span></td></tr>
            <tr><td>Water recycled / reused</td><td>3,180 (61%)</td><td>L/day</td><td><span class="badge badge-warning">⚠ Below ZLD target</span></td></tr>
          </tbody>
        </table>
      </div>

      <!-- GRI 303 Accordion -->
      <div class="card" style="margin-bottom:20px">
        <div class="accordion-header" id="gri-header" onclick="toggleAccordion('gri')">
          <div>
            <div style="font-weight:700;font-size:15px;color:var(--primary)">🌍 GRI 303 Water & Effluents Disclosure</div>
            <div style="font-size:13px;color:var(--text-muted)">All fields auto-populated · Click to expand</div>
          </div>
          <span class="accordion-arrow" id="gri-arrow">▼</span>
        </div>
        <div class="accordion-body" id="gri-body">
          <table class="report-table" style="margin-top:12px">
            <thead><tr><th>GRI Indicator</th><th>Description</th><th>Value</th></tr></thead>
            <tbody>
              <tr><td>GRI 303-1</td><td>Interactions with water as a shared resource</td><td>Tirupur water-stressed cluster · AQUEDUCT High Risk</td></tr>
              <tr><td>GRI 303-2</td><td>Management of water discharge-related impacts</td><td>ZLD ETP installed · Partial compliance</td></tr>
              <tr><td>GRI 303-3</td><td>Water withdrawal</td><td>14,200 L/day (12,400 GW + 1,800 Municipal)</td></tr>
              <tr><td>GRI 303-4</td><td>Water discharge</td><td>2,020 L/day (residual, non-ZLD)</td></tr>
              <tr><td>GRI 303-5</td><td>Water consumption</td><td>11,020 L/day (net)</td></tr>
            </tbody>
          </table>
          <button class="btn btn-outline btn-sm" style="margin-top:16px" onclick="openReportModal('gri')">⬇ Download GRI 303 Pack</button>
        </div>
      </div>

      <!-- EU CSDDD -->
      <div class="card" style="margin-bottom:20px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:12px">
          <div>
            <div style="font-weight:700;font-size:16px;color:var(--primary)">🇪🇺 EU CSDDD Supplier Assessment Pack</div>
            <div style="font-size:13px;color:var(--text-muted)">Status: Needs 90 more days of continuous data</div>
          </div>
          <button class="btn btn-outline btn-sm" onclick="openReportModal('csddd')">⬇ Download Draft</button>
        </div>
        <div style="margin-bottom:16px">
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:14px;font-weight:600">
            <span>Data Completeness</span><span style="color:var(--primary)">62%</span>
          </div>
          <div class="progress-bar-wrapper" style="height:14px"><div class="progress-bar-fill accent" style="width:62%"></div></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:13px">
          ${[
            ['Water withdrawal data (90 days)', true],
            ['Energy consumption linkage', true],
            ['Supply chain water mapping', false],
            ['ETP discharge quality records', true],
            ['Worker water access policy', false],
            ['Grievance mechanism documented', false],
            ['Water stewardship plan', false],
            ['Board sign-off on water policy', true],
          ].map(([item, done]) => `
            <div style="display:flex;align-items:center;gap:8px;padding:8px 12px;background:var(--surface-2);border-radius:6px;">
              <span style="color:${done ? 'var(--success)' : 'var(--text-muted)'};font-weight:700">${done ? '✓' : '○'}</span>
              <span style="color:${done ? 'var(--text-primary)' : 'var(--text-muted)'}">${item}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- ZLD Flow -->
      <div class="card" style="margin-bottom:20px">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;flex-wrap:wrap;gap:12px">
          <div>
            <div style="font-weight:700;font-size:16px;color:var(--primary)">⚗️ ZLD Compliance Flow Monitor</div>
            <div style="font-size:13px;color:var(--danger);font-weight:500">⚠️ 2,020 L/day being discharged — ZLD requires zero discharge</div>
          </div>
          <button class="btn btn-outline-accent btn-sm" onclick="openReportModal('cpcb')">📋 CPCB Form V</button>
        </div>
        <div class="zld-flow">
          <div class="zld-node">
            <div class="zld-node-label">ETP Inlet</div>
            <div class="zld-node-val">8,400</div>
            <div class="zld-node-unit">L/day</div>
          </div>
          <div class="zld-arrow">→</div>
          <div class="zld-node">
            <div class="zld-node-label">Treated Output</div>
            <div class="zld-node-val">5,200</div>
            <div class="zld-node-unit">L/day</div>
          </div>
          <div class="zld-arrow">→</div>
          <div class="zld-node">
            <div class="zld-node-label">Recycled</div>
            <div class="zld-node-val">3,180</div>
            <div class="zld-node-unit">L/day (61%)</div>
          </div>
          <div class="zld-arrow">→</div>
          <div class="zld-node red">
            <div class="zld-node-label">Discharged ⚠</div>
            <div class="zld-node-val">2,020</div>
            <div class="zld-node-unit">L/day</div>
          </div>
        </div>
        <div style="background:var(--bg);border-radius:8px;padding:14px;margin-top:16px;font-size:14px;color:var(--text-secondary)">
          💡 <strong>Recommendation:</strong> Install closed-loop ETP recirculation for cooling tower top-up to eliminate residual 2,020 L/day discharge. Estimated cost: ₹80,000 one-time. Payback: 8 months.
        </div>
      </div>

      <!-- Green Credits -->
      <div class="card" style="background:linear-gradient(135deg,rgba(42,157,143,0.06),var(--white));border-color:rgba(42,157,143,0.3)">
        <div style="font-weight:700;font-size:16px;color:var(--accent);margin-bottom:20px">🌱 Green Credit Programme (GCP)</div>
        <div class="grid-4" style="margin-bottom:20px">
          <div style="text-align:center">
            <div style="font-size:26px;font-weight:800;color:var(--accent)">18,400 L</div>
            <div style="font-size:12px;color:var(--text-muted)">Water saved this month vs. baseline</div>
          </div>
          <div style="text-align:center">
            <div style="font-size:26px;font-weight:800;color:var(--primary)">6.2 ML</div>
            <div style="font-size:12px;color:var(--text-muted)">Projected annual savings (if all recs implemented)</div>
          </div>
          <div style="text-align:center">
            <div style="font-size:26px;font-weight:800;color:var(--accent)">12</div>
            <div style="font-size:12px;color:var(--text-muted)">Green Credits eligible per year</div>
          </div>
          <div style="text-align:center">
            <div style="font-size:26px;font-weight:800;color:var(--warning)">Pending</div>
            <div style="font-size:12px;color:var(--text-muted)">Registration status</div>
          </div>
        </div>
        <button class="btn btn-accent" onclick="alert('Redirecting to Green Credit Programme portal...')">Register for Green Credit Programme →</button>
      </div>
    </div>

  </div>
  `;
}

// ─── DASHBOARD TAB SWITCHING ──────────────────────────────────────────────────
function switchTab(tab) {
  ['live', 'bench', 'comply'].forEach(t => {
    document.getElementById('tab-' + t).classList.toggle('active', t === tab);
    document.getElementById('panel-' + t).classList.toggle('active', t === tab);
  });
  if (tab === 'bench') {
    setTimeout(initBenchCharts, 50);
  }
}

function bindDashboardTabs() {
  // already attached via onclick attrs
}

// ─── ZONE TOOLTIP ─────────────────────────────────────────────────────────────
function showZoneInfo(name, status, current, avg, note) {
  const existing = document.getElementById('zone-tooltip-box');
  if (existing) existing.remove();
  const box = document.createElement('div');
  box.id = 'zone-tooltip-box';
  box.style.cssText = 'position:fixed;background:rgba(13,27,42,0.95);color:white;padding:14px 18px;border-radius:10px;font-size:13px;z-index:500;line-height:1.7;max-width:260px;box-shadow:0 8px 32px rgba(0,0,0,0.3)';
  box.innerHTML = `<strong>${name}</strong> — ${status}<br>Current: ${current}<br>Last hour avg: ${avg} L/hr<br><span style="opacity:0.85">${note}</span><br><span style="font-size:11px;opacity:0.6;margin-top:6px;display:block">Click anywhere to dismiss</span>`;
  box.style.top = '50%';
  box.style.left = '50%';
  box.style.transform = 'translate(-50%,-50%)';
  document.body.appendChild(box);
  document.addEventListener('click', function remove(e) {
    if (!box.contains(e.target)) { box.remove(); document.removeEventListener('click', remove); }
  }, { once: false });
  setTimeout(() => {
    document.addEventListener('click', () => box.remove(), { once: true });
  }, 100);
}

// ─── MARK IMPLEMENTING ────────────────────────────────────────────────────────
function markImplementing(btn) {
  btn.textContent = '✅ In Progress';
  btn.style.background = 'var(--success)';
  btn.disabled = true;
}
function remindLater(btn) {
  btn.textContent = '⏰ Reminded';
  btn.style.background = 'var(--text-muted)';
  btn.style.color = 'white';
  btn.disabled = true;
}

// ─── ACCORDION ────────────────────────────────────────────────────────────────
function toggleAccordion(id) {
  const body = document.getElementById(id + '-body');
  const header = document.getElementById(id + '-header');
  const arrow = document.getElementById(id + '-arrow');
  body.classList.toggle('open');
  header.classList.toggle('accordion-open');
  arrow.textContent = body.classList.contains('open') ? '▲' : '▼';
}

// ─── CHARTS ───────────────────────────────────────────────────────────────────
function initDashboardCharts() {
  // Usage Chart
  const uctx = document.getElementById('usage-chart');
  if (!uctx || uctx._chartInst) return;
  uctx._chartInst = new Chart(uctx, {
    type: 'line',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [
        {
          label: 'Water Usage (L)',
          data: [13800, 14200, 11200, 15400, 17800, 13600, 14200],
          borderColor: '#1B4F8A',
          backgroundColor: 'rgba(27,79,138,0.08)',
          borderWidth: 2.5,
          pointRadius: 5,
          pointBackgroundColor: ctx => {
            const v = [13800,14200,11200,15400,17800,13600,14200][ctx.dataIndex];
            return v === 11200 ? '#22C55E' : v === 17800 ? '#EF4444' : '#1B4F8A';
          },
          pointBorderWidth: 2,
          tension: 0.4,
          fill: true,
        },
        {
          label: 'Target (L)',
          data: [12000, 12000, 12000, 12000, 12000, 12000, 12000],
          borderColor: '#2A9D8F',
          borderWidth: 2,
          borderDash: [6, 4],
          pointRadius: 0,
          tension: 0,
          fill: false,
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        tooltip: {
          callbacks: {
            afterLabel: ctx => {
              const notes = { 2: '✅ Best day of week', 4: '⚠️ Night shift boiler issue' };
              return notes[ctx.dataIndex] || '';
            }
          }
        },
        legend: { position: 'top' }
      },
      scales: {
        y: { beginAtZero: false, min: 9000, grid: { color: 'rgba(0,0,0,0.05)' } },
        x: { grid: { display: false } }
      }
    }
  });
}

function initBenchCharts() {
  // Gauge (doughnut)
  const gctx = document.getElementById('gauge-chart');
  if (gctx && !gctx._chartInst) {
    gctx._chartInst = new Chart(gctx, {
      type: 'doughnut',
      data: {
        datasets: [{
          data: [150, 10, 25, 65],
          backgroundColor: ['#22C55E', '#E5E7EB', '#F59E0B', '#EF4444'],
          borderWidth: 0,
          circumference: 180,
          rotation: 270,
        }]
      },
      options: {
        responsive: false,
        cutout: '70%',
        plugins: { legend: { display: false }, tooltip: { enabled: false } }
      }
    });
  }

  // Benchmark bar chart
  const bctx = document.getElementById('bench-chart');
  if (bctx && !bctx._chartInst) {
    bctx._chartInst = new Chart(bctx, {
      type: 'bar',
      data: {
        labels: ['Water Intensity\n(L/kg)', 'Energy for Water\n(kWh/day)', 'ETP Recycling\n(%)', 'Dye Bath Reuse\n(%)', 'ZLD Compliance\n(%)'],
        datasets: [
          {
            label: 'Ravi Textiles',
            data: [185, 42, 61, 42, 61],
            backgroundColor: 'rgba(27,79,138,0.85)',
            borderRadius: 6,
          },
          {
            label: 'Cluster Median',
            data: [160, 35, 74, 58, 76],
            backgroundColor: 'rgba(42,157,143,0.75)',
            borderRadius: 6,
          }
        ]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'top' } },
        scales: {
          y: { grid: { color: 'rgba(0,0,0,0.05)' }, beginAtZero: true },
          x: { grid: { display: false } }
        }
      }
    });
  }

  // Report preview chart
  const rctx = document.getElementById('report-chart');
  if (rctx && !rctx._chartInst) {
    rctx._chartInst = new Chart(rctx, {
      type: 'doughnut',
      data: {
        labels: ['Recycled', 'Discharged', 'Evaporation'],
        datasets: [{
          data: [3180, 2020, 1000],
          backgroundColor: ['#22C55E', '#EF4444', '#F59E0B'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: false,
        plugins: { legend: { position: 'right', labels: { font: { size: 11 } } } }
      }
    });
  }
}
