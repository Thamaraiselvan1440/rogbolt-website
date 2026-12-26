(function () {
  if (document.getElementById('rbAsstLauncher')) return;

  const WA_NUMBER = '919547772348';

  const UI = {
    en: {
      badge: 'Guided FAQ (Approved Data)',
      title: 'ROGBOLT Assistant',
      sub: 'English & தமிழ் • Fixed-Price Verified',
      placeholder: 'Ask about price, website, DNS, SLA...',
      send: 'Send',
      clearTitle: 'Clear chat',
      copyLabel: 'Copy',
      copiedLabel: 'Copied!',
      greeting: 'Hi! Ask me about ROGBOLT fixed-price packages, services, SLA hours, warranty, or consultation booking. I answer strictly from approved ROGBOLT facts — anything custom goes straight to our team on WhatsApp.',
      fallback: 'That needs a human review so we never guess prices or promises. Tap below to send your exact question on WhatsApp:',
      waBtn: 'Ask Team on WhatsApp →',
      chips: [
        { label: 'Fixed Pricing', q: 'pricing' },
        { label: 'Services Status', q: 'services' },
        { label: 'SLA & Support', q: 'sla' },
        { label: 'Cloud / DNS', q: 'dns' },
        { label: 'Warranty & IP', q: 'warranty' },
        { label: 'YouTube', q: 'youtube' },
        { label: 'Book a Call', q: 'book' }
      ],
      note: 'Guided FAQ using approved ROGBOLT data (no external LLM API).'
    },
    ta: {
      badge: 'வழிகாட்டப்பட்ட FAQ (அனுமதிக்கப்பட்ட தகவல்)',
      title: 'ROGBOLT உதவியாளர்',
      sub: 'தமிழ் & English • நிலையான கட்டணம் (Fixed)',
      placeholder: 'விலை, வெப்சைட், DNS, SLA பற்றி கேளுங்கள்...',
      send: 'அனுப்பு',
      clearTitle: 'சாட்டை அழி',
      copyLabel: 'நகலெடு',
      copiedLabel: 'நகலெடுக்கப்பட்டது!',
      greeting: 'வணக்கம்! ROGBOLT-ன் நிலையான கட்டணப் பேக்கேஜ்கள் (Fixed Price), சேவைகள், SLA நேரம், warranty, அல்லது consultation booking பற்றி கேளுங்கள். அனுமதிக்கப்பட்ட விவரங்களில் இருந்து மட்டுமே பதில் தருவேன்.',
      fallback: 'இந்தக் கேள்விக்குத் தவறான விலை அல்லது வாக்குறுதி சொல்லாமல் எங்கள் குழுவால் சரிபார்ப்பதே சிறந்தது. கீழே அழுத்தி WhatsApp-ல் அனுப்புங்கள்:',
      waBtn: 'WhatsApp-ல் குழுவிடம் கேளுங்கள் →',
      chips: [
        { label: 'நிலையான விலை', q: 'விலை' },
        { label: 'சேவை நிலைகள்', q: 'சேவைகள்' },
        { label: 'SLA & நேரம்', q: 'sla' },
        { label: 'Cloud / DNS', q: 'dns' },
        { label: 'Warranty & உரிமை', q: 'warranty' },
        { label: 'YouTube', q: 'youtube' },
        { label: 'Consultation Book', q: 'book' }
      ],
      note: 'இது அனுமதிக்கப்பட்ட ROGBOLT தகவல்களின் வழிகாட்டப்பட்ட FAQ (வெளி LLM API இல்லை).'
    }
  };

  const KB = [
    {
      keys: ['price', 'pricing', 'cost', 'rate', 'fee', 'package', 'quote', 'starter', 'growth', 'fixed', 'discount', 'negotiate', 'விலை', 'கட்டணம்', 'பேக்கேஜ்', '4999', '29999', '8999', '19999', '75000'],
      en: 'ROGBOLT Fixed-Price Rate Card (No hidden markups):\n• Diagnostic Audit & Hardening: ₹4,999 (Fixed; 100% credited toward Growth)\n• Growth Fast Web & Booking Launch: ₹29,999 (Fixed Standard Scope)\n• Cloud Setup, DNS & Mail Hardening: ₹8,999 (Fixed)\n• AI Assistant Integration: ₹19,999 (Fixed Setup)\n• Custom App / MVP Phase-1 Sprint: ₹75,000 (Fixed Phase-1)\n• Optional Managed AMC: ₹4,500/mo (or ₹45,000/yr — 2 months free)\nThird-party hosting, domains, gateway fees (~2%), and GST apply separately.',
      ta: 'ROGBOLT நிலையான கட்டணப் பட்டியல் (Fixed Price — மறைமுகக் கட்டணம் இல்லை):\n• Diagnostic Audit & Hardening: ₹4,999 (Growth எடுத்தால் 100% கழிக்கப்படும்)\n• Growth Fast Web & Booking Launch: ₹29,999 (Fixed)\n• Cloud Setup, DNS & Mail Hardening: ₹8,999 (Fixed)\n• AI Assistant Integration: ₹19,999 (Fixed)\n• Custom App / MVP Phase-1 Sprint: ₹75,000 (Fixed Phase-1)\n• விருப்ப Managed AMC: ₹4,500/மாதம் (அல்லது ₹45,000/ஆண்டு — 2 மாதம் இலவசம்)\nமூன்றாம் தரப்பு hosting, domain, payment gateway (~2%), GST தனியாக இருக்கும்.',
      cta: { label: 'Open Cloud Cost Estimator →', href: '/cloud-cost-estimator/' }
    },
    {
      keys: ['service', 'offer', 'what do you do', 'available', 'partner', 'planned', 'சேவை', 'சேவைகள்'],
      en: 'Delivery status across our 3 divisions:\n• Available Now (Direct): Fast mobile websites, direct booking flows, Cloudflare DNS/SSL, SPF/DKIM/DMARC hardening, diagnostic audits, and Managed AMC.\n• Partner Delivered (Vetted Specialists): Custom web/mobile apps, APIs, automated offsite backups, and WhatsApp/Web AI assistants.\n• Planned (Roadmap): Full multi-region disaster recovery.',
      ta: '3 பிரிவுகளின் சேவை நிலை:\n• Available Now (நேரடி): Fast mobile websites, direct booking flows, Cloudflare DNS/SSL, SPF/DKIM/DMARC, diagnostic audit, Managed AMC.\n• Partner Delivered (சிறப்புக் குழு): Custom web/mobile apps, APIs, offsite backups, WhatsApp/Web AI.\n• Planned (எதிர்காலத் திட்டம்): முழு Disaster Recovery.'
    },
    {
      keys: ['sla', 'support', 'hour', 'time', '24/7', 'amc', 'emergency', 'மணி', 'நேரம்', 'ஆதரவு'],
      en: 'Monitoring vs. Human Support:\n• Automated uptime monitoring alerts run 24/7 on managed plans.\n• Human emergency response under active AMC (₹4,500/mo or ₹45,000/yr) operates 9:00 AM – 9:00 PM IST with a 4-hour response target in Sri Vijaya Puram.\n• Exclusions: AWS/Cloudflare/ISP/submarine cable or payment gateway outages, plus new feature requests.',
      ta: 'Monitoring & Human Support:\n• Automated uptime alerts 24/7 இயங்கும் (அது 24/7 human support அல்ல).\n• Active AMC (₹4,500/மாதம் அல்லது ₹45,000/ஆண்டு) வாடிக்கையாளர்களுக்கு 9:00 AM – 9:00 PM IST நேரத்தில் Sri Vijaya Puram-ல் 4-மணி நேர response target.\n• மூன்றாம் தரப்பு outage (AWS/Cloudflare/ISP/payment gateway) இதில் அடங்காது.'
    },
    {
      keys: ['dns', 'cloud', 'cloudflare', 'email', 'spf', 'dkim', 'dmarc', 'ssl', 'migration', 'hosting', 'estimator', 'மெயில்'],
      en: 'Cloud & Email Security (Fixed ₹8,999):\n• We follow a 4-step DNS migration checklist (export zone → replicate MX/SPF/DKIM/DMARC as grey cloud → lower TTL → verify) to help avoid email disruption.\n• You keep full ownership of your domain, Cloudflare, and hosting accounts.',
      ta: 'Cloud & Email Security (Fixed ₹8,999):\n• 4-படி DNS cutover (zone export → MX/SPF/DKIM/DMARC grey cloud → TTL குறைப்பு → சரிபார்ப்பு) மூலம் email இடையூறைக் குறைக்கிறோம்.\n• Domain, Cloudflare, hosting கணக்குகளின் உரிமை முழுக்க உங்களிடமே இருக்கும்.',
      cta: { label: 'Run Free DNS Checker →', href: '/dns-email-checker/' }
    },
    {
      keys: ['website', 'web', 'hotel', 'resort', 'booking', 'ota', 'app', 'mobile', 'வெப்சைட்', 'ஹோட்டல்', 'புக்கிங்'],
      en: 'Websites & Hospitality Bookings (Fixed ₹29,999):\n• Lean mobile-first sites target fast loading on island networks (actual speed varies by network & host).\n• Direct booking flows avoid typical ~15%–25% OTA commissions, though payment gateway fees (~2%) apply separately if online UPI/card checkout is enabled.',
      ta: 'Websites & Direct Booking (Fixed ₹29,999):\n• மொபைல் நெட்வொர்க்கிற்கு ஏற்ற இலகுவான websites (உண்மையான வேகம் network & hosting-ஐப் பொறுத்தது).\n• Direct booking மூலம் ~15%–25% OTA commission தவிர்க்க உதவுகிறது; online UPI/card payment gateway கட்டணம் (~2%) தனியாக இருக்கும்.',
      cta: { label: 'View Websites Page →', href: '/website-development/' }
    },
    {
      keys: ['warranty', 'refund', 'cancel', 'ip', 'ownership', 'code', 'privacy', 'data', 'உரிமை', 'வாரண்டி', 'தகவல்'],
      en: 'Ownership, Warranty & Privacy:\n• Custom deliverables transfer to you upon final milestone payment.\n• 90-day warranty covers code defects in delivered custom scope only (not new features, third-party API changes, or external edits).\n• Completed Diagnostic Audits (₹4,999) and delivered milestones are non-refundable.\n• This site has no backend database — forms route to WhatsApp only when you tap Send.',
      ta: 'உரிமை, Warranty & Privacy:\n• இறுதி payment முடிந்ததும் custom code உரிமை உங்களுக்கு மாற்றப்படும்.\n• 90-day warranty என்பது delivered scope-ல் உள்ள code பிழைகளுக்கு மட்டுமே.\n• முடிந்த ₹4,999 Diagnostic Audit / delivered milestones திரும்பப் பெற முடியாது.\n• இந்த website-ல் மறைமுக database இல்லை; WhatsApp-ல் Send அழுத்தினாலே செய்தி வரும்.'
    },
    {
      keys: ['youtube', 'channel', 'video', 'social', 'instagram', 'linkedin', 'x', 'twitter', 'யூடியூப்'],
      en: 'Official ROGBOLT Channels:\n• YouTube: @ROGBOLT — Brand intros, cloud tips & email security Shorts.\n• Website Hub: https://rogbolt.com/\nFor privacy and faster routing, please send project inquiries through our website or DM "SECURE" on socials.',
      ta: 'ROGBOLT அதிகாரப்பூர்வத் தளங்கள்:\n• YouTube: @ROGBOLT — Brand intros, cloud tips & email security Shorts.\n• இணையதளம்: https://rogbolt.com/\nபாதுகாப்பிற்காகவும் விரைவான பதிலுக்காகவும் உங்கள் தேவைகளை இணையதளம் வழியாகவோ அல்லது சமூக வலைதளங்களில் DM "SECURE" எனவோ அனுப்பலாம்.',
      cta: { label: 'Visit @ROGBOLT on YouTube →', href: 'https://www.youtube.com/@ROGBOLT', external: true }
    },
    {
      keys: ['book', 'call', 'contact', 'phone', 'whatsapp', 'email', 'address', 'location', 'office', 'founder', 'முகவரி', 'தொடர்பு', 'போன்'],
      en: 'Contact & Consultation:\n• Legal Entity: ROGBOLT TECHNOLOGIES (OPC) PRIVATE LIMITED\n• Location: Sri Vijaya Puram (Port Blair), South Andaman – 744206\n• Website Hub: https://rogbolt.com/\n• Book a 30-min IST slot directly on the Book Call tab or tap the WhatsApp button below.',
      ta: 'தொடர்பு & Consultation:\n• நிறுவனம்: ROGBOLT TECHNOLOGIES (OPC) PRIVATE LIMITED\n• இடம்: Sri Vijaya Puram (Port Blair), South Andaman – 744206\n• இணையதளம்: https://rogbolt.com/\n• Book Call பிரிவில் IST நேரத்தைத் தேர்ந்தெடுக்கலாம் அல்லது கீழே WhatsApp மூலம் தொடர்பு கொள்ளலாம்.'
    },
    {
      keys: ['ai', 'chatbot', 'bot', 'assistant', 'tamil', 'சாட்பாட்'],
      en: 'AI Assistants (Partner Delivered — Fixed ₹19,999 Setup):\n• API usage billed separately to your account.\n• Configured to answer strictly from verified client FAQs/tariffs and escalate custom requests to human staff.\n• External LLM keys are never placed in public browser code.',
      ta: 'AI Assistants (Partner Delivered — Fixed ₹19,999 Setup):\n• API கட்டணம் தனியாக.\n• சரிபார்க்கப்பட்ட FAQ/விலை விவரங்களில் மட்டுமே பதிலளிக்கும்; சிக்கலான கேள்விகளை மனித staff-க்கு மாற்றும்.\n• Public JS code-ல் API key வைக்கப்படுவதில்லை.'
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
      @keyframes rbPulse {
        0%, 100% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.35); opacity: 0.55; }
      }
      @keyframes rbBlink {
        0%, 80%, 100% { opacity: 0.25; transform: translateY(0); }
        40% { opacity: 1; transform: translateY(-2px); }
      }
      @keyframes rbFadeUp {
        from { opacity: 0; transform: translateY(6px); }
        to { opacity: 1; transform: translateY(0); }
      }
      #rbAsstLauncher {
        position: fixed; right: 14px; bottom: 138px;
        height: 40px; padding: 0 14px; border-radius: 50px;
        background: linear-gradient(135deg, #0066FF, #00D2FF);
        color: #030A17; border: 1px solid rgba(255,255,255,0.35);
        font-family: system-ui, -apple-system, sans-serif;
        font-size: 0.76rem; font-weight: 800; cursor: pointer;
        box-shadow: 0 8px 24px rgba(0, 210, 255, 0.38);
        z-index: 160; display: inline-flex; align-items: center; gap: 7px;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
      }
      #rbAsstLauncher:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(0, 210, 255, 0.5); }
      #rbAsstDot {
        width: 8px; height: 8px; border-radius: 50%;
        background: #030A17; box-shadow: 0 0 0 2px rgba(255,255,255,0.6);
        animation: rbPulse 2s infinite;
      }
      @media (min-width: 900px) {
        #rbAsstLauncher { right: 24px; bottom: 82px; }
      }
      #rbAsstPanel {
        position: fixed; right: 14px; bottom: 186px;
        width: min(360px, calc(100vw - 28px));
        height: min(490px, calc(100vh - 205px));
        background: rgba(8, 18, 38, 0.96); backdrop-filter: blur(18px);
        border: 1px solid rgba(0, 210, 255, 0.7);
        border-radius: 18px; box-shadow: 0 20px 52px rgba(0,0,0,0.8);
        z-index: 240; display: none; flex-direction: column; overflow: hidden;
        font-family: system-ui, -apple-system, sans-serif; color: #F8FAFC;
      }
      @media (min-width: 900px) {
        #rbAsstPanel { right: 24px; bottom: 132px; height: 500px; }
      }
      #rbAsstPanel.open { display: flex; animation: rbFadeUp 0.22s ease; }
      .rb-asst-head {
        padding: 12px 14px; background: rgba(4,9,22,0.96);
        border-bottom: 1px solid rgba(0,210,255,0.28);
        display: flex; justify-content: space-between; align-items: center; gap: 8px;
      }
      .rb-asst-title { font-size: 0.9rem; font-weight: 800; line-height: 1.2; color: #FFFFFF; }
      .rb-asst-sub { font-size: 0.65rem; color: #7DD3FC; font-weight: 600; }
      .rb-asst-controls { display: flex; align-items: center; gap: 5px; }
      .rb-lang-btn {
        background: rgba(255,255,255,0.08); color: #CBD5E1;
        border: 1px solid rgba(0,210,255,0.3); border-radius: 6px;
        padding: 3px 7px; font-size: 0.68rem; font-weight: 800; cursor: pointer;
      }
      .rb-lang-btn.active { background: #00D2FF; color: #030A17; border-color: #00D2FF; }
      .rb-icon-btn {
        background: none; border: none; color: #CBD5E1; font-size: 1.05rem;
        line-height: 1; padding: 2px 5px; cursor: pointer; border-radius: 6px;
      }
      .rb-icon-btn:hover { color: #FFFFFF; background: rgba(255,255,255,0.1); }
      .rb-asst-log {
        flex: 1; overflow-y: auto; padding: 12px; display: flex;
        flex-direction: column; gap: 9px; background: rgba(4,9,22,0.52);
      }
      .rb-msg {
        max-width: 92%; padding: 9px 12px; border-radius: 13px;
        font-size: 0.78rem; line-height: 1.5; white-space: pre-line; word-wrap: break-word;
        animation: rbFadeUp 0.2s ease;
      }
      .rb-msg-bot {
        align-self: flex-start; background: rgba(11,22,44,0.96);
        border: 1px solid rgba(0,210,255,0.28); color: #E2E8F0;
      }
      .rb-msg-user {
        align-self: flex-end; background: linear-gradient(135deg, #0066FF, #0095D9);
        border: 1px solid rgba(0,210,255,0.5); color: #FFFFFF; font-weight: 600;
      }
      .rb-msg-actions {
        display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 8px;
      }
      .rb-copy-btn {
        background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.18);
        color: #CBD5E1; border-radius: 6px; padding: 3px 8px;
        font-size: 0.65rem; font-weight: 700; cursor: pointer;
      }
      .rb-copy-btn:hover { border-color: #00D2FF; color: #FFFFFF; }
      .rb-inline-cta {
        display: inline-block; background: rgba(0,210,255,0.14);
        border: 1px solid rgba(0,210,255,0.42); color: #7DD3FC; text-decoration: none;
        padding: 4px 9px; border-radius: 6px; font-size: 0.68rem; font-weight: 800;
      }
      .rb-inline-cta:hover { background: rgba(0,210,255,0.28); color: #FFFFFF; }
      .rb-wa-esc {
        display: inline-block; background: rgba(16,185,129,0.2);
        border: 1px solid rgba(16,185,129,0.5); color: #34D399; text-decoration: none;
        padding: 5px 10px; border-radius: 7px; font-size: 0.72rem; font-weight: 800;
      }
      .rb-typing { display: inline-flex; gap: 4px; padding: 4px 2px; }
      .rb-typing span {
        width: 6px; height: 6px; border-radius: 50%; background: #00D2FF;
        animation: rbBlink 1.2s infinite;
      }
      .rb-typing span:nth-child(2) { animation-delay: 0.2s; }
      .rb-typing span:nth-child(3) { animation-delay: 0.4s; }
      .rb-asst-chips {
        padding: 8px 10px; display: flex; flex-wrap: wrap; gap: 5px;
        border-top: 1px solid rgba(255,255,255,0.08); background: rgba(8,18,38,0.96);
      }
      .rb-chip {
        background: rgba(0,210,255,0.1); color: #7DD3FC;
        border: 1px solid rgba(0,210,255,0.28); border-radius: 999px;
        padding: 4px 9px; font-size: 0.67rem; font-weight: 700; cursor: pointer;
        transition: background 0.15s ease;
      }
      .rb-chip:hover { background: rgba(0,210,255,0.24); color: #FFFFFF; }
      .rb-asst-form {
        display: flex; gap: 6px; padding: 9px 10px;
        border-top: 1px solid rgba(0,210,255,0.24); background: rgba(4,9,22,0.96);
      }
      .rb-asst-input {
        flex: 1; background: #030914; border: 1px solid rgba(0,210,255,0.32);
        border-radius: 8px; padding: 7px 10px; color: #FFFFFF; font-size: 0.8rem; outline: none;
      }
      .rb-asst-input:focus { border-color: #00D2FF; }
      .rb-asst-send {
        background: linear-gradient(90deg, #0066FF, #00D2FF); color: #030A17;
        border: none; border-radius: 8px; padding: 0 12px; font-size: 0.76rem; font-weight: 800; cursor: pointer;
      }
      .rb-asst-note {
        font-size: 0.63rem; color: #94A3B8; text-align: center;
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
    launcher.innerHTML = '<span id="rbAsstDot"></span><span>EN / தமிழ் Help</span>';

    const panel = document.createElement('aside');
    panel.id = 'rbAsstPanel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'ROGBOLT Guided FAQ Assistant');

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
          <button type="button" class="rb-icon-btn" id="rbAsstClear" title="Clear chat" aria-label="Clear chat">&#8635;</button>
          <button type="button" class="rb-icon-btn" id="rbAsstClose" aria-label="Close" style="font-size:1.25rem;">&times;</button>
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
    const btnClear = panel.querySelector('#rbAsstClear');
    const dotEl = launcher.querySelector('#rbAsstDot');

    function copyText(text, btn) {
      const done = () => {
        btn.textContent = UI[lang].copiedLabel;
        setTimeout(() => { btn.textContent = UI[lang].copyLabel; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => {});
      }
    }

    function addMsg(text, who, opts) {
      const options = opts || {};
      const div = document.createElement('div');
      div.className = 'rb-msg ' + (who === 'user' ? 'rb-msg-user' : 'rb-msg-bot');

      const body = document.createElement('div');
      body.textContent = text;
      div.appendChild(body);

      if (who === 'bot' && (options.waQuery || options.cta || options.allowCopy)) {
        const actions = document.createElement('div');
        actions.className = 'rb-msg-actions';

        if (options.cta) {
          const link = document.createElement('a');
          link.className = 'rb-inline-cta';
          link.href = options.cta.href;
          link.textContent = options.cta.label;
          if (options.cta.external) {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
          }
          actions.appendChild(link);
        }

        if (options.waQuery) {
          const a = document.createElement('a');
          a.className = 'rb-wa-esc';
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
          a.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(options.waQuery);
          a.textContent = UI[lang].waBtn;
          actions.appendChild(a);
        }

        if (options.allowCopy) {
          const copyBtn = document.createElement('button');
          copyBtn.type = 'button';
          copyBtn.className = 'rb-copy-btn';
          copyBtn.textContent = UI[lang].copyLabel;
          copyBtn.addEventListener('click', () => copyText(text, copyBtn));
          actions.appendChild(copyBtn);
        }

        div.appendChild(actions);
      }

      logEl.appendChild(div);
      logEl.scrollTop = logEl.scrollHeight;
      return div;
    }

    function showTyping() {
      const div = document.createElement('div');
      div.className = 'rb-msg rb-msg-bot';
      div.innerHTML = '<div class="rb-typing"><span></span><span></span><span></span></div>';
      logEl.appendChild(div);
      logEl.scrollTop = logEl.scrollHeight;
      return div;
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
      const typingEl = showTyping();
      setTimeout(() => {
        typingEl.remove();
        const match = findAnswer(clean);
        if (match) {
          addMsg(match[lang], 'bot', { cta: match.cta, allowCopy: true });
        } else {
          const waText = `Hi ROGBOLT CLOUD, I asked the website assistant: "${clean}"`;
          addMsg(UI[lang].fallback, 'bot', { waQuery: waText });
        }
      }, 280);
    }

    function renderLang(resetLog) {
      const t = UI[lang];
      panel.querySelector('#rbAsstTitle').textContent = t.title;
      panel.querySelector('#rbAsstSub').textContent = t.sub;
      inputEl.placeholder = t.placeholder;
      panel.querySelector('#rbAsstSendBtn').textContent = t.send;
      panel.querySelector('#rbAsstNote').textContent = t.note;
      btnClear.title = t.clearTitle;
      btnClear.setAttribute('aria-label', t.clearTitle);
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
      if (dotEl) dotEl.style.display = 'none';
      if (panel.classList.contains('open')) inputEl.focus();
    });
    panel.querySelector('#rbAsstClose').addEventListener('click', () => panel.classList.remove('open'));
    btnClear.addEventListener('click', () => renderLang(true));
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
