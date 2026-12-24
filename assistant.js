(function () {
  if (document.getElementById('rbAsstLauncher')) return;

  const WA_NUMBER = '919547772348';

  const UI = {
    en: {
      badge: 'Guided FAQ (Approved Data)',
      title: 'ROGBOLT Assistant',
      sub: 'English & தமிழ் • No fabricated promises',
      placeholder: 'Ask about price, website, DNS, SLA...',
      send: 'Send',
      greeting: 'Hi! Ask me about ROGBOLT packages, services, SLA hours, warranty, or consultation booking. I answer strictly from approved ROGBOLT facts — anything custom goes straight to our human team on WhatsApp.',
      fallback: 'That needs a human review so we do not guess prices or promises. Tap below to send your exact question on WhatsApp:',
      waBtn: 'Ask Human Team on WhatsApp →',
      chips: [
        { label: 'Pricing & Packages', q: 'pricing' },
        { label: 'Services Status', q: 'services' },
        { label: 'Support & SLA Hours', q: 'sla' },
        { label: 'Cloud / DNS Audit', q: 'dns' },
        { label: '90-Day Warranty & IP', q: 'warranty' },
        { label: 'Book a Call', q: 'book' }
      ],
      note: 'Guided FAQ using approved ROGBOLT data (not connected to an external LLM).'
    },
    ta: {
      badge: 'வழிகாட்டப்பட்ட FAQ (அனுமதிக்கப்பட்ட தகவல்)',
      title: 'ROGBOLT உதவியாளர்',
      sub: 'தமிழ் & English • துல்லியமான தகவல்கள் மட்டும்',
      placeholder: 'விலை, வெப்சைட், DNS, SLA பற்றி கேளுங்கள்...',
      send: 'அனுப்பு',
      greeting: 'வணக்கம்! ROGBOLT packages, சேவைகள், SLA நேரம், warranty, அல்லது consultation booking பற்றி கேளுங்கள். அனுமதிக்கப்பட்ட விவரங்களில் இருந்து மட்டுமே பதில் தருவேன்; தனிப்பட்ட தேவைகளை WhatsApp-ல் நேரடியாக மனிதக் குழுவுக்கு அனுப்பலாம்.',
      fallback: 'இந்தக் கேள்விக்குத் தவறான விலை அல்லது வாக்குறுதி சொல்லாமல் மனிதக் குழுவால் சரிபார்ப்பதே சிறந்தது. கீழே அழுத்தி WhatsApp-ல் அனுப்புங்கள்:',
      waBtn: 'WhatsApp-ல் குழுவிடம் கேளுங்கள் →',
      chips: [
        { label: 'விலை & Packages', q: 'விலை' },
        { label: 'சேவை நிலைகள்', q: 'சேவைகள்' },
        { label: 'SLA & ஆதரவு நேரம்', q: 'sla' },
        { label: 'Cloud / DNS சோதனை', q: 'dns' },
        { label: 'Warranty & உரிமை', q: 'warranty' },
        { label: 'Consultation Book', q: 'book' }
      ],
      note: 'இது அனுமதிக்கப்பட்ட ROGBOLT தகவல்களின் வழிகாட்டப்பட்ட FAQ (வெளி LLM API இணைக்கப்படவில்லை).'
    }
  };

  const KB = [
    {
      keys: ['price', 'pricing', 'cost', 'rate', 'fee', 'package', 'quote', 'starter', 'growth', 'விலை', 'கட்டணம்', 'பேக்கேஜ்', '3500', '25000'],
      en: 'Indicative ROGBOLT packages:\n• Starter Audit & Hardening: ₹3,500 (one-time)\n• Growth Fast Web & Booking Launch: ₹25,000+ (one-time; optional AMC ₹4,000/mo)\n• Business (Custom App / Cloud / AI): Custom Quote after discovery\n• Optional modules: Cloud/DNS setup ₹8,500 | AI Assistant ₹15,000 | Custom App/MVP ₹55,000+\nThird-party hosting, domains, gateway fees (~2%), and GST apply separately.',
      ta: 'ROGBOLT தோராயப் பேக்கேஜ்கள்:\n• Starter Audit & Hardening: ₹3,500 (ஒருமுறை)\n• Growth Fast Web & Booking: ₹25,000+ (ஒருமுறை; விருப்ப AMC ₹4,000/மாதம்)\n• Business (Custom App / Cloud / AI): Custom Quote\n• தனி modules: Cloud/DNS ₹8,500 | AI Assistant ₹15,000 | Custom App/MVP ₹55,000+\nமூன்றாம் தரப்பு hosting, domain, payment gateway (~2%), GST தனியாக இருக்கும்.'
    },
    {
      keys: ['service', 'offer', 'what do you do', 'available', 'partner', 'planned', 'சேவை', 'சேவைகள்'],
      en: 'Delivery status across our 3 divisions:\n• Available Now (Direct): Fast mobile websites, direct booking flows, Cloudflare DNS/SSL, SPF/DKIM/DMARC hardening, basic security audits, and Managed AMC.\n• Partner Delivered (Vetted Specialists): Custom web/mobile apps, APIs, automated offsite backups, and WhatsApp/Web AI assistants.\n• Planned (Roadmap): Full multi-region disaster recovery.',
      ta: '3 பிரிவுகளின் சேவை நிலை:\n• Available Now (நேரடி): Fast mobile websites, direct booking flows, Cloudflare DNS/SSL, SPF/DKIM/DMARC, security audit, Managed AMC.\n• Partner Delivered (சிறப்புக் குழு): Custom web/mobile apps, APIs, offsite backups, WhatsApp/Web AI.\n• Planned (எதிர்காலத் திட்டம்): முழு Disaster Recovery.'
    },
    {
      keys: ['sla', 'support', 'hour', 'time', '24/7', 'amc', 'emergency', 'மணி', 'நேரம்', 'ஆதரவு'],
      en: 'Monitoring vs. Human Support:\n• Automated uptime monitoring alerts run 24/7 on managed plans.\n• Human emergency response under active AMC (₹4,000/mo) operates 9:00 AM – 9:00 PM IST with a 4-hour response target in Sri Vijaya Puram.\n• Exclusions: AWS/Cloudflare/ISP/submarine cable or payment gateway outages, plus new feature requests.',
      ta: 'Monitoring & Human Support:\n• Automated uptime alerts 24/7 இயங்கும் (அது 24/7 human support அல்ல).\n• Active AMC (₹4,000/மாதம்) வாடிக்கையாளர்களுக்கு 9:00 AM – 9:00 PM IST நேரத்தில் Sri Vijaya Puram-ல் 4-மணி நேர response target.\n• மூன்றாம் தரப்பு outage (AWS/Cloudflare/ISP/payment gateway) இதில் அடங்காது.'
    },
    {
      keys: ['dns', 'cloud', 'cloudflare', 'email', 'spf', 'dkim', 'dmarc', 'ssl', 'migration', 'hosting', 'estimator', 'மெயில்'],
      en: 'Cloud & Email Security:\n• We follow a 4-step DNS migration checklist (export zone → replicate MX/SPF/DKIM/DMARC as grey cloud → lower TTL → verify) to help avoid email disruption.\n• You keep full ownership of your domain, Cloudflare, and hosting accounts.\n• Try our Indicative Cloud Cost Estimator at /cloud-cost-estimator/.',
      ta: 'Cloud & Email Security:\n• 4-படி DNS cutover (zone export → MX/SPF/DKIM/DMARC grey cloud → TTL குறைப்பு → சரிபார்ப்பு) மூலம் email இடையூறைக் குறைக்கிறோம்.\n• Domain, Cloudflare, hosting கணக்குகளின் உரிமை முழுக்க உங்களிடமே இருக்கும்.\n• தோராய cloud செலவைப் பார்க்க /cloud-cost-estimator/ பக்கத்தைப் பாருங்கள்.'
    },
    {
      keys: ['website', 'web', 'hotel', 'resort', 'booking', 'ota', 'app', 'mobile', 'வெப்சைட்', 'ஹோட்டல்', 'புக்கிங்'],
      en: 'Websites & Hospitality Bookings:\n• Lean mobile-first sites target fast loading on island networks (actual speed varies by network & host).\n• Direct booking flows avoid typical ~15%–25% OTA commissions, though payment gateway fees (~2%) apply separately if online UPI/card checkout is enabled.',
      ta: 'Websites & Direct Booking:\n• மொபைல் நெட்வொர்க்கிற்கு ஏற்ற இலகுவான websites (உண்மையான வேகம் network & hosting-ஐப் பொறுத்தது).\n• Direct booking மூலம் ~15%–25% OTA commission தவிர்க்க உதவுகிறது; online UPI/card payment gateway கட்டணம் (~2%) தனியாக இருக்கும்.'
    },
    {
      keys: ['warranty', 'refund', 'cancel', 'ip', 'ownership', 'code', 'privacy', 'data', 'உரிமை', 'வாரண்டி', 'தகவல்'],
      en: 'Ownership, Warranty & Privacy:\n• Custom deliverables transfer to you upon final milestone payment.\n• 90-day warranty covers code defects in delivered custom scope only (not new features, third-party API changes, or external edits).\n• Completed audits (₹3,500) and delivered milestones are non-refundable.\n• This site has no backend database — forms route to WhatsApp only when you tap Send.',
      ta: 'உரிமை, Warranty & Privacy:\n• இறுதி payment முடிந்ததும் custom code உரிமை உங்களுக்கு மாற்றப்படும்.\n• 90-day warranty என்பதுdelivered scope-ல் உள்ள code பிழைகளுக்கு மட்டுமே.\n• முடிந்த ₹3,500 audit / delivered milestones திரும்பப் பெற முடியாது.\n• இந்த website-ல் மறைமுக database இல்லை; WhatsApp-ல் Send அழுத்தினாலே செய்தி வரும்.'
    },
    {
      keys: ['book', 'call', 'contact', 'phone', 'whatsapp', 'email', 'address', 'location', 'office', 'founder', 'முகவரி', 'தொடர்பு', 'போன்'],
      en: 'Contact & Consultation:\n• Founder: Tamarai Selvan — ROGBOLT TECHNOLOGIES (OPC) PRIVATE LIMITED\n• Location: C/O Shorepoint Village, Ferrargunj Tehsil, Sri Vijaya Puram (Port Blair) – 744206\n• Phone / WhatsApp: +91 95477 72348\n• Email: thamarai@rogbolt.com\n• Book a 30-min IST slot on the Book Call tab.',
      ta: 'தொடர்பு & Consultation:\n• Founder: Tamarai Selvan — ROGBOLT TECHNOLOGIES (OPC) PRIVATE LIMITED\n• இடம்: C/O Shorepoint Village, Ferrargunj Tehsil, Sri Vijaya Puram (Port Blair) – 744206\n• Phone / WhatsApp: +91 95477 72348\n• Email: thamarai@rogbolt.com\n• Book Call பிரிவில் IST நேரத்தைத் தேர்ந்தெடுக்கலாம்.'
    },
    {
      keys: ['ai', 'chatbot', 'bot', 'assistant', 'tamil', 'சாட்பாட்'],
      en: 'AI Assistants (Partner Delivered):\n• Setup starts at ₹15,000 (API usage billed separately).\n• Configured to answer strictly from verified client FAQs/tariffs and escalate custom requests to human staff.\n• External LLM keys are never placed in public browser code.',
      ta: 'AI Assistants (Partner Delivered):\n• தொடக்க setup: ₹15,000 (API கட்டணம் தனியாக).\n• சரிபார்க்கப்பட்ட FAQ/விலை விவரங்களில் மட்டுமே பதிலளிக்கும்; சிக்கலான கேள்விகளை மனித staff-க்கு மாற்றும்.\n• Public JS code-ல் API key வைக்கப்படுவதில்லை.'
    },
    {
      keys: ['offline', 'pwa', 'install', 'app'],
      en: 'PWA Offline Mode:\n• Cached core pages, service guides, and logos remain viewable offline.\n• WhatsApp messages, consultation requests, and MP4 videos require internet. See /offline.html for details.',
      ta: 'PWA Offline Mode:\n• Cache செய்யப்பட்ட பக்கங்களும் logo-வும் இணையம் இன்றியே தெரியும்.\n• WhatsApp செய்திகள், booking, மற்றும் MP4 வீடியோக்களுக்கு internet தேவை (/offline.html பார்க்கவும்).'
    }
  ];

  let lang = 'en';

  function injectStyles() {
    if (document.getElementById('rbAsstStyles')) return;
    const style = document.createElement('style');
    style.id = 'rbAsstStyles';
    style.textContent = `
      #rbAsstLauncher {
        position: fixed; right: 14px; bottom: 138px;
        height: 40px; padding: 0 13px; border-radius: 50px;
        background: linear-gradient(135deg, #0066FF, #00D2FF);
        color: #030A17; border: 1px solid rgba(255,255,255,0.3);
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 0.76rem; font-weight: 800; cursor: pointer;
        box-shadow: 0 8px 22px rgba(0, 210, 255, 0.35);
        z-index: 160; display: inline-flex; align-items: center; gap: 6px;
      }
      @media (min-width: 900px) {
        #rbAsstLauncher { right: 24px; bottom: 82px; }
      }
      #rbAsstPanel {
        position: fixed; right: 14px; bottom: 186px;
        width: min(350px, calc(100vw - 28px));
        height: min(460px, calc(100vh - 210px));
        background: #081226; border: 1px solid #00D2FF;
        border-radius: 18px; box-shadow: 0 18px 46px rgba(0,0,0,0.75);
        z-index: 240; display: none; flex-direction: column; overflow: hidden;
        font-family: system-ui, -apple-system, sans-serif; color: #F8FAFC;
      }
      @media (min-width: 900px) {
        #rbAsstPanel { right: 24px; bottom: 132px; height: 470px; }
      }
      #rbAsstPanel.open { display: flex; }
      .rb-asst-head {
        padding: 12px 14px; background: rgba(4,9,22,0.96);
        border-bottom: 1px solid rgba(0,210,255,0.28);
        display: flex; justify-content: space-between; align-items: center; gap: 8px;
      }
      .rb-asst-title { font-size: 0.9rem; font-weight: 800; line-height: 1.2; }
      .rb-asst-sub { font-size: 0.66rem; color: #94A3B8; }
      .rb-asst-controls { display: flex; align-items: center; gap: 5px; }
      .rb-lang-btn {
        background: rgba(255,255,255,0.08); color: #CBD5E1;
        border: 1px solid rgba(0,210,255,0.3); border-radius: 6px;
        padding: 3px 7px; font-size: 0.68rem; font-weight: 800; cursor: pointer;
      }
      .rb-lang-btn.active { background: #00D2FF; color: #030A17; border-color: #00D2FF; }
      .rb-close-btn {
        background: none; border: none; color: #CBD5E1; font-size: 1.25rem;
        line-height: 1; padding: 0 4px; cursor: pointer;
      }
      .rb-asst-log {
        flex: 1; overflow-y: auto; padding: 12px; display: flex;
        flex-direction: column; gap: 8px; background: rgba(4,9,22,0.55);
      }
      .rb-msg {
        max-width: 90%; padding: 9px 11px; border-radius: 12px;
        font-size: 0.78rem; line-height: 1.48; white-space: pre-line; word-wrap: break-word;
      }
      .rb-msg-bot { align-self: flex-start; background: rgba(11,22,44,0.95); border: 1px solid rgba(0,210,255,0.28); color: #E2E8F0; }
      .rb-msg-user { align-self: flex-end; background: rgba(0,102,255,0.35); border: 1px solid rgba(0,210,255,0.45); color: #FFFFFF; }
      .rb-wa-esc {
        display: inline-block; margin-top: 8px; background: rgba(16,185,129,0.2);
        border: 1px solid rgba(16,185,129,0.5); color: #34D399; text-decoration: none;
        padding: 6px 10px; border-radius: 8px; font-size: 0.74rem; font-weight: 800;
      }
      .rb-asst-chips {
        padding: 8px 10px; display: flex; flex-wrap: wrap; gap: 5px;
        border-top: 1px solid rgba(255,255,255,0.08); background: rgba(8,18,38,0.95);
      }
      .rb-chip {
        background: rgba(0,210,255,0.1); color: #7DD3FC;
        border: 1px solid rgba(0,210,255,0.28); border-radius: 999px;
        padding: 4px 9px; font-size: 0.68rem; font-weight: 700; cursor: pointer;
      }
      .rb-chip:hover { background: rgba(0,210,255,0.22); color: #FFFFFF; }
      .rb-asst-form {
        display: flex; gap: 6px; padding: 9px 10px;
        border-top: 1px solid rgba(0,210,255,0.24); background: rgba(4,9,22,0.96);
      }
      .rb-asst-input {
        flex: 1; background: #030914; border: 1px solid rgba(0,210,255,0.32);
        border-radius: 8px; padding: 7px 10px; color: #FFFFFF; font-size: 0.8rem; outline: none;
      }
      .rb-asst-send {
        background: linear-gradient(90deg, #0066FF, #00D2FF); color: #030A17;
        border: none; border-radius: 8px; padding: 0 12px; font-size: 0.76rem; font-weight: 800; cursor: pointer;
      }
      .rb-asst-note {
        font-size: 0.64rem; color: #94A3B8; text-align: center;
        padding: 4px 8px 6px; background: rgba(4,9,22,0.98);
      }
    `;
    document.head.appendChild(style);
  }

  function init() {
    injectStyles();

    const launcher = document.createElement('button');
    launcher.id = 'rbAsstLauncher';
    launcher.type = 'button';
    launcher.setAttribute('aria-label', 'Open ROGBOLT Guided FAQ Assistant');
    launcher.textContent = 'EN / தமிழ் Help';

    const panel = document.createElement('aside');
    panel.id = 'rbAsstPanel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'ROGBOLT Guided FAQ Assistant');

    // Prevent horizontal swipe handler on main site from firing inside the chat widget
    ['touchstart', 'touchend'].forEach((ev) => {
      panel.addEventListener(ev, (e) => e.stopPropagation(), { passive: true });
    });

    panel.innerHTML = `
      <div class="rb-asst-head">
        <div>
          <div class="rb-asst-title" id="rbAsstTitle"></div>
          <div class="rb-asst-sub" id="rbAsstSub"></div>
        </div>
        <div class="rb-asst-controls">
          <button type="button" class="rb-lang-btn active" id="rbLangEn">EN</button>
          <button type="button" class="rb-lang-btn" id="rbLangTa">தமிழ்</button>
          <button type="button" class="rb-close-btn" id="rbAsstClose" aria-label="Close">&times;</button>
        </div>
      </div>
      <div class="rb-asst-log" id="rbAsstLog"></div>
      <div class="rb-asst-chips" id="rbAsstChips"></div>
      <form class="rb-asst-form" id="rbAsstForm">
        <input class="rb-asst-input" id="rbAsstInput" type="text" autocomplete="off">
        <button class="rb-asst-send" id="rbAsstSendBtn" type="submit"></button>
      </form>
      <div class="rb-asst-note" id="rbAsstNote"></div>
    `;

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    const logEl = panel.querySelector('#rbAsstLog');
    const chipsEl = panel.querySelector('#rbAsstChips');
    const inputEl = panel.querySelector('#rbAsstInput');
    const formEl = panel.querySelector('#rbAsstForm');
    const btnEn = panel.querySelector('#rbLangEn');
    const btnTa = panel.querySelector('#rbLangTa');

    function addMsg(text, who, waQuery) {
      const div = document.createElement('div');
      div.className = 'rb-msg ' + (who === 'user' ? 'rb-msg-user' : 'rb-msg-bot');
      div.textContent = text;
      if (waQuery) {
        const a = document.createElement('a');
        a.className = 'rb-wa-esc';
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(waQuery);
        a.textContent = UI[lang].waBtn;
        div.appendChild(document.createElement('br'));
        div.appendChild(a);
      }
      logEl.appendChild(div);
      logEl.scrollTop = logEl.scrollHeight;
    }

    function findAnswer(query) {
      const norm = query.toLowerCase();
      let best = null;
      let bestHits = 0;
      for (const item of KB) {
        let hits = 0;
        for (const k of item.keys) {
          if (norm.includes(k.toLowerCase())) hits++;
        }
        if (hits > bestHits) {
          bestHits = hits;
          best = item;
        }
      }
      return best;
    }

    function handleQuery(rawText, chipLabel) {
      const clean = rawText.trim();
      if (!clean) return;
      addMsg(chipLabel || clean, 'user');
      const match = findAnswer(clean);
      if (match) {
        addMsg(match[lang], 'bot');
      } else {
        const waText = `Hi ROGBOLT CLOUD, I asked the website assistant: "${clean}"`;
        addMsg(UI[lang].fallback, 'bot', waText);
      }
    }

    function renderLang(resetLog) {
      const t = UI[lang];
      panel.querySelector('#rbAsstTitle').textContent = t.title;
      panel.querySelector('#rbAsstSub').textContent = t.sub;
      inputEl.placeholder = t.placeholder;
      panel.querySelector('#rbAsstSendBtn').textContent = t.send;
      panel.querySelector('#rbAsstNote').textContent = t.note;
      btnEn.classList.toggle('active', lang === 'en');
      btnTa.classList.toggle('active', lang === 'ta');

      chipsEl.textContent = '';
      t.chips.forEach((c) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'rb-chip';
        b.textContent = c.label;
        b.addEventListener('click', () => handleQuery(c.q, c.label));
        chipsEl.appendChild(b);
      });

      if (resetLog) {
        logEl.textContent = '';
        addMsg(t.greeting, 'bot');
      }
    }

    launcher.addEventListener('click', () => {
      panel.classList.toggle('open');
      if (panel.classList.contains('open')) inputEl.focus();
    });
    panel.querySelector('#rbAsstClose').addEventListener('click', () => panel.classList.remove('open'));
    btnEn.addEventListener('click', () => { lang = 'en'; renderLang(true); });
    btnTa.addEventListener('click', () => { lang = 'ta'; renderLang(true); });
    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      handleQuery(inputEl.value);
      inputEl.value = '';
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') panel.classList.remove('open');
    });

    renderLang(true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
