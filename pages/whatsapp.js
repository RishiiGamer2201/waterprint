// ─── WHATSAPP BOT SIMULATOR ───────────────────────────────────────────────────
const WA_CONTENT = {
  en: {
    botName: 'WaterPrint Bot 🌊',
    initialMessages: [
      {
        role: 'bot',
        text: `🌊 <b>WaterPrint Weekly Report | Ravi Textiles</b><br><br>This week: <b>92,000 L</b> | Last week: 98,000 L<br>✅ 6% improvement!<br>Energy for water ops: 340 kWh → ₹2,720<br>Best day: Wednesday (11,200 L)<br>Worst: Friday (17,800 L — night shift boiler issue)<br><br>You're in the <b>top 30%</b> of Tirupur knitwear units this week. 🏆`,
        time: 'Mon 7:00 AM'
      },
      {
        role: 'user',
        text: 'Hello! What is my water usage today?',
        time: '10:24 AM'
      },
      {
        role: 'bot',
        text: `💧 <b>Today's Usage — Ravi Textiles</b><br><br>Current: <b>14,200 L</b> (as of 10:20 AM)<br>Daily target: 12,000 L<br>You are <span style="color:#D97706">⚠️ 18% above target</span><br><br>Main contributor: Dyeing Zone (8,200 L/hr, elevated).<br>Consider reusing today's dye bath before replacing.`,
        time: '10:24 AM'
      }
    ],
    responses: {
      usage: `💧 <b>Today's Usage — Ravi Textiles</b><br><br>Current: <b>14,200 L</b><br>Target: 12,000 L<br>Status: ⚠️ 18% above target<br>Primary cause: Dyeing Zone elevated flow.`,
      reduce: `💡 <b>Top 2 Ways to Reduce Usage</b><br><br>1️⃣ <b>Reuse dye bath</b> — 12 single-use cycles detected. Reusing once more saves 4,800 L/week = ₹14,400/month<br><br>2️⃣ <b>Counter-current washing</b> — saves 30–50% rinse water. Zero cost, 2–3 days to implement.`,
      brsr: `📄 <b>BRSR Water Footprint Report — FY 2025–26</b><br><br>✅ Report is ready!<br>Water intensity: 185 L/kg<br>Water recycled: 61%<br>Data source: IoT sensors (90-day avg)<br><br>📥 Download: <u style="color:#00A884">waterprint.in/reports/RT-2526-BRSR</u><br><span style="font-size:11px;color:#999">Valid for SEBI BRSR Core submission</span>`,
      zld: `⚗️ <b>What is ZLD?</b><br><br>Zero Liquid Discharge (ZLD) means your factory discharges <b>zero wastewater</b> to the environment — all water is treated and recycled internally.<br><br>🏭 <b>Your current status:</b><br>ETP recycling: 61% | ZLD target: ≥80%<br>You're discharging 2,020 L/day<br><br>Fix: Install closed-loop ETP recirculation (~₹80K, 8-month payback).`,
      default: `🤖 I can help with:<br><br>💧 "water usage today"<br>💡 "how to reduce usage"<br>📋 "generate BRSR report"<br>⚗️ "what is ZLD"<br><br>Type <b>help</b> for all options.`
    }
  },
  hi: {
    botName: 'WaterPrint Bot 🌊',
    initialMessages: [
      {
        role: 'bot',
        text: `🌊 <b>WaterPrint साप्ताहिक रिपोर्ट | Ravi Textiles</b><br><br>इस सप्ताह: <b>92,000 लीटर</b> | पिछला सप्ताह: 98,000 L<br>✅ 6% सुधार!<br>ऊर्जा उपयोग: 340 kWh → ₹2,720<br>सबसे अच्छा दिन: बुधवार (11,200 L)<br>सबसे खराब: शुक्रवार (17,800 L — रात की शिफ्ट बॉयलर समस्या)<br><br>आप Tirupur में <b>शीर्ष 30%</b> कारखानों में हैं 🏆`,
        time: 'सोम 7:00 AM'
      },
      {
        role: 'user',
        text: 'आज का पानी का उपयोग कितना है?',
        time: '10:24 AM'
      },
      {
        role: 'bot',
        text: `💧 <b>आज का उपयोग — Ravi Textiles</b><br><br>अभी तक: <b>14,200 लीटर</b><br>लक्ष्य: 12,000 L<br>स्थिति: ⚠️ लक्ष्य से 18% अधिक<br><br>मुख्य कारण: रंगाई क्षेत्र (Dyeing Zone) में अधिक प्रवाह।`,
        time: '10:24 AM'
      }
    ],
    responses: {
      usage: `💧 <b>आज का उपयोग</b><br><br>अभी तक: <b>14,200 लीटर</b><br>लक्ष्य: 12,000 L<br>स्थिति: ⚠️ 18% अधिक`,
      reduce: `💡 <b>पानी बचाने के 2 उपाय</b><br><br>1️⃣ रंग-स्नान (dye bath) को एक बार और उपयोग करें — 4,800 L/सप्ताह बचत<br><br>2️⃣ Counter-current washing — 30–50% पानी की बचत, बिना लागत के`,
      brsr: `📄 <b>BRSR रिपोर्ट तैयार है!</b><br><br>✅ डाउनलोड करें: <u style="color:#00A884">waterprint.in/reports/RT-2526-BRSR</u>`,
      zld: `⚗️ <b>ZLD क्या है?</b><br><br>Zero Liquid Discharge का मतलब है कि आपका कारखाना पर्यावरण में कोई गंदा पानी नहीं छोड़ता।<br><br>आपकी स्थिति: 61% रीसाइकिल (लक्ष्य: 80%)`,
      default: `🤖 मैं इसमें मदद कर सकता हूं:<br><br>💧 "आज का पानी उपयोग"<br>💡 "पानी कैसे बचाएं"<br>📋 "BRSR रिपोर्ट बनाएं"<br>⚗️ "ZLD क्या है"`
    }
  },
  ta: {
    botName: 'WaterPrint Bot 🌊',
    initialMessages: [
      {
        role: 'bot',
        text: `🌊 <b>WaterPrint வாராந்திர அறிக்கை | Ravi Textiles</b><br><br>இந்த வாரம்: <b>92,000 லிட்டர்</b> | கடந்த வாரம்: 98,000 L<br>✅ 6% மேம்பாடு!<br>ஆற்றல் பயன்பாடு: 340 kWh → ₹2,720<br>சிறந்த நாள்: புதன்கிழமை (11,200 L)<br>மோசமான நாள்: வெள்ளி (17,800 L — இரவு ஷிஃப்ட் பாய்லர் பிரச்சனை)<br><br>நீங்கள் Tirupur-ல் <b>மேல் 30%</b> தொழிற்சாலைகளில் உள்ளீர்கள் 🏆`,
        time: 'திங் 7:00 AM'
      },
      {
        role: 'user',
        text: 'இன்று என் தண்ணீர் பயன்பாடு என்ன?',
        time: '10:24 AM'
      },
      {
        role: 'bot',
        text: `💧 <b>இன்றைய பயன்பாடு — Ravi Textiles</b><br><br>தற்போது: <b>14,200 லிட்டர்</b><br>இலக்கு: 12,000 L<br>நிலை: ⚠️ இலக்கை விட 18% அதிகம்<br><br>முக்கிய காரணம்: சாயம் தொட்டி மண்டலத்தில் அதிக ஓட்டம்.`,
        time: '10:24 AM'
      }
    ],
    responses: {
      usage: `💧 <b>இன்றைய பயன்பாடு</b><br><br>தற்போது: <b>14,200 லிட்டர்</b><br>இலக்கு: 12,000 L<br>நிலை: ⚠️ 18% அதிகம்`,
      reduce: `💡 <b>தண்ணீர் மிச்சப்படுத்த 2 வழிகள்</b><br><br>1️⃣ சாயக் குளியல் மீண்டும் பயன்படுத்துங்கள் — 4,800 L/வாரம் சேமிப்பு<br><br>2️⃣ Counter-current washing — 30–50% சேமிப்பு, செலவில்லாமல்`,
      brsr: `📄 <b>BRSR அறிக்கை தயாராக உள்ளது!</b><br><br>✅ பதிவிறக்கம்: <u style="color:#00A884">waterprint.in/reports/RT-2526-BRSR</u>`,
      zld: `⚗️ <b>ZLD என்றால் என்ன?</b><br><br>Zero Liquid Discharge என்பது தொழிற்சாலை கழிவு நீரை வெளியே விடாமல் முழுமையாக சுத்திகரித்து மீண்டும் பயன்படுத்துவது.<br><br>உங்கள் நிலை: 61% மறுசுழற்சி (இலக்கு: 80%)`,
      default: `🤖 நான் உதவ முடியும்:<br><br>💧 "இன்று நீர் பயன்பாடு"<br>💡 "நீர் எப்படி மிச்சப்படுத்துவது"<br>📋 "BRSR அறிக்கை உருவாக்கு"<br>⚗️ "ZLD என்றால் என்ன"`
    }
  }
};

let currentLang = 'en';

function renderWhatsapp() {
  return `
  <div style="background:var(--bg);min-height:calc(100vh - 64px);padding:40px 24px">
    <div style="max-width:800px;margin:0 auto">
      <div style="text-align:center;margin-bottom:32px">
        <div class="tag" style="margin-bottom:12px">WHATSAPP DEMO</div>
        <div style="font-size:28px;font-weight:800;color:var(--text-primary);margin-bottom:8px">WhatsApp Bot Simulator</div>
        <div style="font-size:15px;color:var(--text-secondary)">Works on any phone — no internet-connected smartphone required. Factory managers can report in their language.</div>
      </div>

      <div class="lang-toggle">
        <button class="lang-btn active" id="lang-en" onclick="switchLang('en')">🇬🇧 English</button>
        <button class="lang-btn" id="lang-hi" onclick="switchLang('hi')">🇮🇳 हिंदी</button>
        <button class="lang-btn" id="lang-ta" onclick="switchLang('ta')">🇮🇳 தமிழ்</button>
      </div>

      <div style="display:flex;gap:32px;align-items:flex-start;flex-wrap:wrap;justify-content:center">
        <!-- Phone frame -->
        <div class="phone-frame">
          <div class="phone-screen">
            <div class="wa-chat-header">
              <div class="wa-avatar">🌊</div>
              <div>
                <div class="wa-contact-name" id="bot-name">WaterPrint Bot 🌊</div>
                <div class="wa-contact-status">online · Ravi Textiles, Tirupur</div>
              </div>
            </div>
            <div class="wa-messages" id="wa-messages"></div>
            <div class="wa-input-bar">
              <input class="wa-input" id="wa-input" placeholder="Type a message..." onkeydown="if(event.key==='Enter')sendWaMessage()">
              <button class="wa-send-btn" onclick="sendWaMessage()">➤</button>
            </div>
          </div>
        </div>

        <!-- Hint panel -->
        <div style="flex:1;min-width:240px;max-width:300px">
          <div class="card" style="margin-bottom:16px">
            <div style="font-weight:700;font-size:14px;margin-bottom:12px;color:var(--primary)">💬 Try asking:</div>
            ${[
              ['What\'s my water usage today?', 'usage'],
              ['How do I reduce my usage?', 'reduce'],
              ['Generate BRSR report', 'brsr'],
              ['What is ZLD?', 'zld'],
            ].map(([q, k]) => `
              <button onclick="injectQuestion('${q}')" style="display:block;width:100%;text-align:left;padding:10px 14px;margin-bottom:8px;border:1.5px solid var(--border);border-radius:8px;background:var(--surface-2);font-size:13px;font-family:Inter,sans-serif;cursor:pointer;color:var(--text-primary);transition:all 0.15s" onmouseover="this.style.borderColor='var(--primary)'" onmouseout="this.style.borderColor='var(--border)'">"${q}"</button>
            `).join('')}
          </div>
          <div class="card" style="background:linear-gradient(135deg,var(--primary),var(--primary-dark));color:white;border:none">
            <div style="font-size:13px;opacity:0.85;margin-bottom:12px">📱 Works on basic phones via SMS</div>
            <div style="font-size:13px;opacity:0.85">🌐 Available in 8+ regional languages</div>
            <div style="font-size:13px;opacity:0.85;margin-top:8px">⚡ AI responses in under 3 seconds</div>
            <div style="font-size:13px;opacity:0.85;margin-top:8px">📋 Reports sent as PDF links</div>
          </div>
        </div>
      </div>
    </div>
  </div>
  `;
}

function bindWhatsapp() {
  renderWaMessages();
}

function renderWaMessages() {
  const container = document.getElementById('wa-messages');
  if (!container) return;
  container.innerHTML = '';
  const msgs = WA_CONTENT[currentLang].initialMessages;
  msgs.forEach(m => appendWaMsg(m.role, m.text, m.time, false));
  container.scrollTop = container.scrollHeight;
}

function appendWaMsg(role, text, time, scroll = true) {
  const container = document.getElementById('wa-messages');
  if (!container) return;
  const div = document.createElement('div');
  div.className = 'wa-msg ' + role;
  div.innerHTML = `${text}<div class="wa-msg-time">${time || getCurrentTime()} ${role === 'bot' ? '' : '✓✓'}</div>`;
  container.appendChild(div);
  if (scroll) setTimeout(() => { container.scrollTop = container.scrollHeight; }, 10);
}

function getCurrentTime() {
  const now = new Date();
  return now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0') + ' ' + (now.getHours() >= 12 ? 'PM' : 'AM');
}

function switchLang(lang) {
  currentLang = lang;
  ['en', 'hi', 'ta'].forEach(l => {
    document.getElementById('lang-' + l).classList.toggle('active', l === lang);
  });
  document.getElementById('bot-name').textContent = WA_CONTENT[lang].botName;
  renderWaMessages();
}

function injectQuestion(q) {
  const input = document.getElementById('wa-input');
  if (input) { input.value = q; sendWaMessage(); }
}

function sendWaMessage() {
  const input = document.getElementById('wa-input');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  appendWaMsg('user', text);
  setTimeout(() => {
    const reply = getBotReply(text.toLowerCase());
    appendWaMsg('bot', reply);
  }, 800);
}

function getBotReply(query) {
  const r = WA_CONTENT[currentLang].responses;
  if (query.includes('usage') || query.includes('water') || query.includes('आज') || query.includes('இன்று') || query.includes('पानी')) return r.usage;
  if (query.includes('reduce') || query.includes('save') || query.includes('help') || query.includes('बचा') || query.includes('குறை')) return r.reduce;
  if (query.includes('brsr') || query.includes('report') || query.includes('रिपोर्ट') || query.includes('அறிக்கை')) return r.brsr;
  if (query.includes('zld') || query.includes('zero') || query.includes('discharge') || query.includes('क्या है') || query.includes('என்ன')) return r.zld;
  return r.default;
}
