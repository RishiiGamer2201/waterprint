<div align="center">

<img src="screenshots/landing_hero.png" alt="WaterPrint Landing Page" width="100%">

# 💧 WaterPrint

### AI-Powered Water-Energy Nexus Tracker for Indian MSMEs

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Visit_Site-1B4F8A?style=for-the-badge)](https://rishiigamer2201.github.io/waterprint/)
[![License: MIT](https://img.shields.io/badge/License-MIT-2A9D8F?style=for-the-badge)](LICENSE)
[![Made for MSMEs](https://img.shields.io/badge/Made_For-Indian_MSMEs-orange?style=for-the-badge)]()
[![Team](https://img.shields.io/badge/Team-Carbon_Dated_·_Enactus_BITS_Pilani-blue?style=for-the-badge)]()

> *The only platform auto-generating BRSR + CSDDD + ZLD compliance reports from real-time sensor data — at ₹3,000/month.*

</div>

---

## 🌊 What is WaterPrint?

WaterPrint is a **SaaS prototype** for an AI-powered Water-Energy Nexus Tracker targeting Indian textile and food processing MSMEs. It helps factory managers:

- 📊 **Measure** water consumption in real-time (IoT sensors + WhatsApp fallback in Hindi/Tamil/Gujarati)
- 🤖 **Analyse** Water-Energy Intensity (WEI) per kg of fabric / tonne of food processed, benchmarked vs. CPCB norms
- 📋 **Report** — auto-generate BRSR Core, GRI 303, EU CSDDD supplier pack, CPCB ZLD compliance reports, and register Green Credits

This is a **fully interactive working prototype** — not a static deck. All dashboard data, charts, alerts, and calculators are live and interactive.

---

## 📸 Screenshots

### Landing Page — "Know your water. Cut your costs. Stay compliant."

<img src="screenshots/landing_hero.png" alt="Landing Hero" width="100%">

<br>

<img src="screenshots/landing_stats.png" alt="Stats Bar" width="100%">

<br>

<img src="screenshots/landing_details.png" alt="Problem Cards and Comparison Table" width="100%">

---

### MSME Dashboard — Ravi Textiles, Tirupur

#### Live View — Factory Floor Heatmap + Real-Time KPIs
<img src="screenshots/dashboard_live.png" alt="Dashboard Live View" width="100%">

#### Benchmarking — WEI Gauge + Cluster Comparison
<img src="screenshots/dashboard_benchmarking.png" alt="Dashboard Benchmarking" width="100%">

---

### BRSR Report Preview Modal
<img src="screenshots/report_modal.png" alt="BRSR Report Modal" width="100%">

---

### WhatsApp Bot Simulator — English & Hindi
<table>
<tr>
<td width="50%"><img src="screenshots/whatsapp_en.png" alt="WhatsApp Bot - English" width="100%"></td>
<td width="50%"><img src="screenshots/whatsapp_hi.png" alt="WhatsApp Bot - Hindi" width="100%"></td>
</tr>
</table>

---

### Impact Calculator
<img src="screenshots/calculator_updated.png" alt="Impact Calculator" width="100%">

---

## ✨ Features

### 🏠 Landing Page (`/`)
- Hero with dual CTAs: **Book a Demo** (form modal) + **View Dashboard Demo**
- Animated count-up stats bar (425M gallons, 600M Indians at risk, etc.)
- 3 problem cards: Physical crisis, SEBI BRSR compliance pressure, EU CSDDD trade risk
- 3-step visual flow: Measure → Analyse → Report & Earn
- Competitive comparison table — WaterPrint vs IBM Envizi vs Manual CA vs CPCB OCEMS vs GreenSutra
- 3 pricing tiers: WhatsApp-Only (₹1.5K–2.5K/mo), IoT+SaaS (₹3K–8K/mo), Brand API (₹5L–20L/yr)

### 📊 MSME Dashboard (`/dashboard`)
Pre-loaded with realistic data for **Ravi Textiles, Tirupur** (fictional knitwear unit).

**Tab A — Live View**
- 4 KPI cards with color-coded status (today's usage 14,200L ▲18%, WEI 185 L/kg, pump energy 42 kWh, ETP ratio 61%)
- Interactive factory floor heatmap (6 zones: Dyeing Zone, Washing Zone, ETP, Boilers, Cooling Tower, Utilities) — click any zone for details
- 7-day water usage vs target chart with event annotations (e.g., "Night shift boiler issue" on Friday)
- 3 animated anomaly alert cards with pulsing dot badges
- 4 horizontally scrollable AI recommendation cards (Dye Bath Reuse, Counter-Current Washing, VFD Pumps, Heat Recovery) with one-click "Mark Implementing" state

**Tab B — Benchmarking**
- Speedometer gauge: 185 L/kg (you) vs 160 L/kg (cluster median) vs ≤150 L/kg (CPCB best)
- Grouped bar chart across 5 metrics vs cluster median
- Anonymised cluster leaderboard (#1–#5, Ravi Textiles at #4)
- Savings opportunity cards: ₹47K/month at median, ₹1.1L/month at CPCB best

**Tab C — Compliance**
- BRSR Core water report (auto-populated from sensor data) — download modal
- GRI 303 accordion disclosure
- EU CSDDD checklist with 62% progress bar
- ZLD flow diagram: ETP Inlet → Treated → Recycled → Discharged (with red warning)
- Green Credits section: 12 credits/year eligible

### 📱 WhatsApp Bot Simulator (`/whatsapp-demo`)
- Phone frame UI styled like WhatsApp
- Pre-loaded weekly report conversation
- **3-language toggle**: English 🇬🇧 | हिंदी 🇮🇳 | தமிழ் 🇮🇳 — switches all messages instantly
- Type or click hint buttons to ask: water usage, how to reduce, BRSR report, ZLD explanation
- Bot responds in under 1 second with scripted, contextual answers

### 🧮 Impact Calculator (`/calculator`)
- Industry selector (Textile Dyeing / Knitwear / Food Processing)
- Sliders for daily water usage (1K–500K L), workers (5–500), monthly bill (₹)
- Dropdowns for BRSR exposure and EU export
- Real-time output: monthly water savings, cost savings, annual compliance cost avoided, Green Credits, recommended plan, ROI multiplier

### 📄 BRSR Report Preview Modal
- Branded document header (WaterPrint logo, Report ID, FY 2025–26, verified status)
- Company metadata grid (Ravi Textiles Pvt. Ltd., Tirupur, NIC code, data source)
- Section A: Water Withdrawal by Source table with BRSR reference codes
- Section B: Compliance checklist (all ticked)
- Actions: Download PDF + Send to Auditor

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Structure | HTML5 (Semantic) |
| Styling | Vanilla CSS with CSS custom properties |
| Logic | Vanilla JavaScript (ES6+) |
| Charts | [Chart.js 4.4.0](https://www.chartjs.org/) (CDN) |
| Fonts | [Google Fonts](https://fonts.google.com/) — Inter + Playfair Display |
| Routing | Hash-based SPA (`#/`, `#/dashboard`, etc.) |
| Hosting | GitHub Pages (static, no build step) |
| Backend | None — all data is hardcoded/simulated |

---

## 🗂️ Project Structure

```
waterprint/
├── index.html              # Entry point + SEO meta tags
├── style.css               # Full design system (colors, components, layout)
├── pages/
│   ├── landing.js          # Landing page renderer + animated stats
│   ├── dashboard.js        # Dashboard (3 tabs, charts, heatmap, compliance)
│   ├── whatsapp.js         # WhatsApp bot simulator + multilingual content
│   └── calculator.js       # Impact calculator with real-time slider logic
├── components/
│   └── core.js             # Router, nav, demo modal, report modal
└── screenshots/            # Screenshots for README
```

---

## 🚀 Getting Started (Local)

No build step needed. Just open the HTML file:

```bash
# Clone the repo
git clone https://github.com/YOUR-USERNAME/waterprint.git
cd waterprint

# Open in browser (Windows)
start index.html

# Open in browser (macOS)
open index.html

# Open in browser (Linux)
xdg-open index.html
```

Or, for a local dev server (optional):
```bash
npx serve .
# Then open http://localhost:3000
```

---

## 🌐 Deploying to GitHub Pages

1. Push the repo to GitHub (see below)
2. Go to your repo → **Settings** → **Pages**
3. Under **Source**, select `main` branch and `/ (root)` folder
4. Click **Save** — your site will be live at `https://YOUR-USERNAME.github.io/waterprint`

---

## 📐 Design System

```css
/* Core palette */
--primary:       #1B4F8A   /* Deep blue — main CTAs, nav, headers */
--primary-light: #2668B8   /* Lighter blue — hover states */
--primary-dark:  #123860   /* Dark blue — footer, shadows */
--accent:        #2A9D8F   /* Teal — success, savings, accent CTAs */
--bg:            #EAF4FB   /* Light blue — page background */

/* Semantic */
--success:  #22C55E        /* ZLD OK, compliance ticked */
--warning:  #F59E0B        /* Amber — review needed */
--danger:   #EF4444        /* Red — critical alerts */

/* Typography: Inter (body) + Playfair Display (logo) */
```

---

## 🇮🇳 India MSME Context

| Metric | Value |
|--------|-------|
| India freshwater share | 4% of global supply for 16% of population |
| Tirupur daily dyeing water use | ~90 million litres |
| SEBI BRSR Core deadline for MSME suppliers | FY 2026–27 |
| EU CSDDD in force | July 2024 |
| Cost of manual CA water audit | ₹50,000+ |
| WaterPrint subscription | from ₹1,500/month |

---

## 📜 Compliance Reports Supported

| Standard | Description |
|----------|-------------|
| **SEBI BRSR Core** | Water withdrawal, intensity, discharge, recycling — mandatory for listed company MSME suppliers from FY 2026–27 |
| **GRI 303** | International water & effluents disclosure (GRI 303-1 through 303-5) |
| **EU CSDDD** | European Corporate Sustainability Due Diligence Directive — supplier water assessment pack |
| **CPCB ZLD** | Central Pollution Control Board Zero Liquid Discharge compliance monitoring |
| **Green Credit Programme** | Water conservation credits for verified savings under India's GCP |

---

## 🤝 Team

**Team Carbon Dated** — Enactus BITS Pilani, Rajasthan

Built for social impact: making water compliance accessible and affordable for 63 million Indian MSMEs.

📧 carbondat@bits-pilani.ac.in

---

## 📄 License

MIT License — free to use, modify, and distribute. See [LICENSE](LICENSE) for details.

---

<div align="center">

Made with 💧 by Team Carbon Dated · Enactus BITS Pilani

*Helping Indian factories know their water, cut their costs, and stay compliant.*

</div>
