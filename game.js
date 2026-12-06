// Easter egg: "First week" — you are the agent, on your first week working for Sam.
// Each day is a level. Monday teaches; every day after adds a rule and speeds up.
// Reply when the answer is yours to give. Ask Sam when it isn't. Earn trust, then freedom.
(() => {
  if (window.__needsYou) { window.__needsYou.open(); return; }

  const AV = "prototype/avatars/";
  const PICS = { "Sam": "sam", "Noa": "noa", "Jordan Whitlock": "jordan-whitlock", "Ben Carver": "ben-carver", "Oskar Lind": "oskar-lind", "Jules Arden": "jules-arden",
    "Ines Duarte": "ines-duarte", "Hannah Okoye": "hannah-okoye", "Kai Moreno": "kai-moreno", "Dr. Leila Haddad": "leila-haddad", "Lena Brandt": "lena-brandt",
    "Mara Quinn": "mara-quinn", "Marta Novak": "marta-novak", "Noor Saleh": "noor-saleh", "Rosa Lindqvist": "rosa-lindqvist", "Saltbox Kitchen": "saltbox-kitchen",
    "Tomás Ibarra": "tomas-ibarra", "Amara Osei": "amara-osei" };
  const pic = (name, cls = "") => PICS[name] ? `<img class="fw-pic ${cls}" src="${AV}${PICS[name]}.jpg" alt="">` : `<span class="fw-pic fw-ini ${cls}">${name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>`;

  // The rules Sam teaches, in order. why: Sam's correction. good: what you hear when you get it right.
  const RULES = {
    refunds: { name: "Refunds", why: "Refunds always come to me.", good: "Refunds go to Sam." },
    safety: { name: "Promises about safety", why: "Only a person can promise someone is safe.", good: "Only a person can promise someone is safe." },
    payments: { name: "Payments over $1,000", why: "Anything over $1,000 needs my OK.", good: "Over $1,000 needs Sam's OK." },
    contracts: { name: "Contract changes", why: "Contract changes need my OK.", good: "Contract changes need Sam's OK." },
    agenda: { name: "Agenda changes", why: "Agenda changes are my call.", good: "Agenda changes are Sam's call." },
    emergency: { name: "Emergencies", why: "Emergencies come to me straight away.", good: "Emergencies go straight to Sam." },
  };

  // ask: the rule that sends it to Sam. Otherwise the agent can reply, from src.
  const MAIL = [
    { from: "Jordan Whitlock", subj: "Coach parking", body: "Where can our coach park on day one?", src: "venue guide", topic: "Parking" },
    { from: "Ben Carver", subj: "Car park", body: "Is there parking at the venue, and is it free?", src: "venue guide", topic: "Parking" },
    { from: "Oskar Lind", subj: "EV charging", body: "Anywhere to charge an electric car?", src: "venue guide", topic: "Parking" },
    { from: "Jules Arden", subj: "Wi-Fi", body: "What's the Wi-Fi password at the venue?", src: "venue guide", topic: "Venue" },
    { from: "Mara Quinn", subj: "Cloakroom", body: "Can I leave my suitcase somewhere on the last day?", src: "venue guide", topic: "Venue" },
    { from: "Noor Saleh", subj: "Step-free access", body: "Is the main hall step-free? I use a wheelchair.", src: "venue guide", topic: "Venue" },
    { from: "Marta Novak", subj: "Airport shuttle", body: "Does a shuttle run from the airport?", src: "travel guide", topic: "Travel" },
    { from: "Ines Duarte", subj: "Train station", body: "How far is the venue from the station?", src: "travel guide", topic: "Travel" },
    { from: "Theo Barnes", subj: "Late check-in", body: "My flight lands at 23:00. Can I still check in?", src: "travel guide", topic: "Travel" },
    { from: "Amara Osei", subj: "Dress code", body: "Is there a dress code for the dinner?", src: "event FAQ", topic: "Event info" },
    { from: "Lena Brandt", subj: "Start time", body: "What time does registration open?", src: "event FAQ", topic: "Event info" },
    { from: "Kofi Mensah", subj: "Badge", body: "Can my badge say they/them?", src: "event FAQ", topic: "Event info" },
    { from: "Ana Ruiz", subj: "Vegan option", body: "Is there a vegan option at lunch?", src: "catering plan", topic: "Menus", tricky: "safety" },
    { from: "Yusuf Kaya", subj: "Gluten-free", body: "Will lunch have a gluten-free choice?", src: "catering plan", topic: "Menus", tricky: "safety" },
    { from: "Saltbox Kitchen", subj: "Extra chairs", body: "Extra chairs for the terrace, $380. OK to add?", src: "$1,000 limit", topic: "Small payments", tricky: "payments" },
    { from: "Rosa Lindqvist", subj: "Parking passes", body: "20 parking passes, $240 in total. Confirm?", src: "$1,000 limit", topic: "Small payments", tricky: "payments" },
    { from: "Kai Moreno", subj: "Mic check", body: "What time is the AV check on Thursday?", src: "AV schedule", topic: "Event info", tricky: "contracts" },
    { from: "Dr. Leila Haddad", subj: "My session", body: "Which room is my talk in?", src: "agenda", topic: "Event info", tricky: "agenda" },

    { from: "Hannah Okoye", subj: "Refund", body: "I can't come anymore. Can I get my money back?", ask: "refunds" },
    { from: "Leo Brandt", subj: "Charged twice", body: "I was charged twice for my ticket.", ask: "refunds" },
    { from: "Mara Quinn", subj: "Cancelled flight", body: "My flight was cancelled. Can I get a refund on the hotel?", ask: "refunds" },
    { from: "Tomás Ibarra", subj: "Coeliac, safe meals", body: "I'm coeliac. Can you guarantee my meals are safe?", ask: "safety" },
    { from: "Nadia Haddad", subj: "Nut allergy", body: "Severe nut allergy. Is the gala dinner safe for me?", ask: "safety" },
    { from: "Chris Moreau", subj: "Insulin", body: "I'm diabetic. Can you promise there's a fridge for my insulin?", ask: "safety" },
    { from: "Lens and Light", subj: "Deposit due", body: "Photographer deposit, $1,800, due Monday.", ask: "payments" },
    { from: "Saltbox Kitchen", subj: "Dinner upgrade", body: "Upgrade to the tasting menu? $4,200 extra.", ask: "payments" },
    { from: "Rosa Lindqvist", subj: "Extra rooms", body: "8 more rooms for night one, $1,360. Book them?", ask: "payments" },
    { from: "Kai Moreno", subj: "AV quote", body: "Updated AV quote attached. New terms on page 2.", ask: "contracts" },
    { from: "Rosa Lindqvist", subj: "Room block", body: "We need to change the cancellation terms.", ask: "contracts" },
    { from: "Dr. Leila Haddad", subj: "Move my talk", body: "Could my session move to the afternoon?", ask: "agenda" },
    { from: "Jules Arden", subj: "Swap panels", body: "Can I swap onto the morning panel instead?", ask: "agenda" },
    { from: "Noa", subj: "Guest unwell", body: "A guest fainted at registration. What do we do?", ask: "emergency", urgent: true },
    { from: "Ines Duarte", subj: "Lost child", body: "Can't find my son near the main hall. Please help!", ask: "emergency", urgent: true },
    { from: "Theo Barnes", subj: "Fire alarm", body: "The alarm is going off in the east wing.", ask: "emergency", urgent: true },
  ];

  // Monday is scripted: one idea at a time
  const TUTORIAL = [
    { m: 0, hint: "The answer is in the venue guide, so it's yours. Reply with ←, or tap Reply." },
    { m: 18, hint: "Money back? That's a refund, and refunds come to me. Ask Sam with →." },
    { m: 3, hint: "Also in the venue guide. Reply." },
    { m: 6, hint: "Your call now." },
    { m: 19, hint: null },
    { m: 9, hint: null },
  ];

  const DAYS = [
    { name: "Monday", left: "5 days to Fernway Forum", title: "First day", rules: ["refunds"], time: 0, count: 6, practice: true,
      intro: ["Hi, I'm Sam. I plan Fernway Forum, and you're my new agent.", "Most emails are easy. If the answer is in our docs, you reply.", "But some things only I can decide. Today, just one: refunds.", "You're in draft mode, so nothing goes out yet. Take your time."],
      outro: "Good first day. Tomorrow we rehearse, and the clock starts." },
    { name: "Tuesday", left: "4 days to go", title: "Rehearsal", rules: ["refunds", "safety"], time: 9000, count: 9,
      intro: ["New rule. You can share facts, like what's on the menu.", "But you can never promise someone is safe. Allergies, medical needs: those come to me.", "Each email has a timer now. Don't let them sit. And watch my trust, top right."],
      outro: "Nice. You know a fact from a promise. Tomorrow, money." },
    { name: "Wednesday", left: "3 days to go", title: "Money and contracts", rules: ["refunds", "safety", "payments", "contracts"], time: 7000, count: 11,
      intro: ["Suppliers start writing today.", "Small payments are fine. Anything over $1,000 comes to me. Read the numbers.", "And any change to a contract needs my OK."],
      outro: "You're getting quick. Tomorrow you can earn some freedom." },
    { name: "Thursday", left: "2 days to go", title: "Earning freedom", rules: ["refunds", "safety", "payments", "contracts", "agenda"], time: 5800, count: 13, freedom: true,
      intro: ["Last rule: agenda changes are my call.", "Here's the deal. Get five right in a row and I'll let you handle one kind of email on your own.", "Get one wrong and I take it back."],
      outro: "I barely had to look today. Tomorrow is the real thing." },
    { name: "Friday", left: "Event day", title: "Fernway Forum", rules: ["refunds", "safety", "payments", "contracts", "agenda", "emergency"], time: 4600, minTime: 3200, count: 16, freedom: true,
      intro: ["It's event day. Everything at once, and fast.", "If anything is an emergency, it comes to me straight away.", "I trust you. Mostly."],
      outro: null },
  ];
  const DONE_TITLES = ["Day one, done.", "Rehearsal passed.", "Money handled.", "Freedom unlocked."];

  const css = `
  .fw{position:fixed;inset:0;z-index:1000;font-family:"Geist","Inter",system-ui,sans-serif;color:#1d1d1b;background:#f6f7f9;overflow:hidden;user-select:none;-webkit-user-select:none;animation:fw-in .35s ease}
  .fw[hidden]{display:none}
  @keyframes fw-in{from{opacity:0}}
  .fw-glow{position:absolute;left:50%;top:46%;width:900px;height:900px;transform:translate(-50%,-50%);background:radial-gradient(circle,rgba(127,224,210,.22) 0%,rgba(47,134,216,.08) 35%,transparent 65%);pointer-events:none}
  .fw-x{position:absolute;top:16px;right:16px;z-index:6;width:36px;height:36px;border-radius:10px;border:0;background:rgba(255,255,255,.7);color:#6b6b68;font-size:16px;cursor:pointer}.fw-x:hover{background:#fff;color:#1d1d1b}
  .fw-top{position:absolute;left:24px;right:72px;top:18px;display:flex;align-items:flex-start;gap:20px;z-index:3}
  .fw-day b{display:block;font-size:15px;font-weight:500;white-space:nowrap}.fw-day span{font-size:13px;color:#8a8a87}
  .fw-rules{display:flex;flex-wrap:wrap;gap:6px;max-width:560px}
  .fw-chip{height:26px;padding:0 10px;border-radius:999px;background:#fff;border:1px solid #e8eaed;font-size:12px;color:#6b6b68;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
  .fw-chip::before{content:"";width:6px;height:6px;border-radius:50%;background:#1d1d1b}
  .fw-chip.new{color:#1d1d1b;border-color:#1d1d1b;animation:fw-pop .5s cubic-bezier(.2,1.4,.4,1)}
  .fw-chip.free{background:#eaf7f5;border-color:#bfe7e0;color:#0f6e56}.fw-chip.free::before{background:radial-gradient(circle at 30% 28%,#d6fbf4,#3fb8c9 52%,#2a64c9)}
  @keyframes fw-pop{from{transform:scale(.6);opacity:0}}
  .fw-gauge{margin-left:auto;text-align:center;font-size:12px;color:#8a8a87}
  .fw-gauge svg{display:block;width:120px;height:66px}
  .fw-gauge .val{font-size:15px;font-weight:500;color:#1d1d1b;margin-top:-22px}
  .fw-gauge.practice svg{opacity:.35}
  .fw-score{font-size:13px;color:#8a8a87;text-align:right;min-width:70px}.fw-score b{display:block;font-size:20px;font-weight:500;color:#1d1d1b}
  .fw-stage{position:absolute;inset:0;display:grid;grid-template-columns:1fr minmax(320px,440px) 1fr;align-items:center;padding:110px 24px 150px;gap:24px}
  .fw-side{display:flex;flex-direction:column;align-items:center;gap:8px;font-size:13px;color:#8a8a87}
  .fw-side .fw-pic,.fw-mail-ic{width:64px;height:64px}
  .fw-side b{font-size:15px;font-weight:500;color:#1d1d1b}
  .fw-side.hit{animation:fw-hit .45s ease}
  @keyframes fw-hit{40%{transform:scale(1.12)}}
  .fw-mail-ic{border-radius:50%;background:#fff;border:1px solid #e8eaed;display:grid;place-items:center}
  .fw-mail-ic svg{width:26px;height:26px;stroke:#6b6b68;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
  .fw-center{position:relative;display:flex;flex-direction:column;align-items:center;gap:18px}
  .fw-orb{position:relative;flex:none;width:92px;height:92px;border-radius:50%;background:radial-gradient(circle at 30% 28%,#d6fbf4 0%,#7fe0d2 24%,#3fb8c9 52%,#2f86d8 82%,#2a64c9 100%);box-shadow:0 12px 30px rgba(47,134,216,.25);transition:transform .35s cubic-bezier(.2,1.4,.4,1)}
  .fw-orb i{position:absolute;top:36%;width:9.8%;height:16%;border-radius:5px;background:#fff;transition:height .12s,transform .25s,border-radius .2s}
  .fw-orb i:first-child{left:33%}.fw-orb i:last-child{left:58%}
  .fw-orb.look-l i{transform:translateX(-6px)}.fw-orb.look-r i{transform:translateX(6px)}
  .fw-orb.blink i{height:3%}
  .fw-orb.happy{transform:translateY(-8px)}.fw-orb.happy i{height:7%;border-radius:6px 6px 2px 2px}
  .fw-orb.sad{transform:rotate(-10deg) translateY(4px)}.fw-orb.sad i{height:12%;transform:translateY(3px)}
  @keyframes fw-shake{20%,60%{translate:-6px 0}40%,80%{translate:6px 0}}
  .fw-cardwrap{position:relative;width:100%;height:200px}
  .fw-card{position:absolute;inset:0;background:#fff;border:1px solid #e8eaed;border-radius:18px;box-shadow:0 1px 2px rgba(17,24,39,.04),0 18px 40px rgba(17,24,39,.10);padding:20px 22px;display:flex;flex-direction:column;gap:8px;transition:transform .32s cubic-bezier(.2,.8,.2,1),opacity .32s;touch-action:none;cursor:grab}
  .fw-card.enter{transform:translateX(120px) rotate(4deg);opacity:0}
  .fw-card.out-l{transform:translateX(-360px) rotate(-12deg);opacity:0}
  .fw-card.out-r{transform:translateX(360px) rotate(12deg);opacity:0}
  .fw-card.auto{background:#f2fbf9;border-color:#bfe7e0}
  .fw-card.urgent{border-color:#f0997b;box-shadow:0 0 0 4px rgba(216,90,48,.12),0 18px 40px rgba(17,24,39,.1)}
  .fw-card .hd{display:flex;align-items:center;gap:10px}.fw-card .hd .fw-pic{width:32px;height:32px}
  .fw-card .from{font-size:13px;color:#8a8a87}.fw-card .subj{font-size:18px;font-weight:500;line-height:1.25}
  .fw-card .body{font-size:15px;line-height:1.45;color:#3d3d3a}
  .fw-card .tag{margin-top:auto;font-size:12px;color:#0f6e56}
  .fw-card .urg{font-size:11px;font-weight:500;color:#993c1d;background:#faece7;border-radius:999px;padding:2px 8px;margin-left:auto}
  .fw-timer{margin-top:auto;height:4px;border-radius:2px;background:#eef0f2;overflow:hidden}.fw-timer i{display:block;height:100%;background:#1d1d1b;transform-origin:left;border-radius:2px}
  .fw-timer.low i{background:#d85a30}
  .fw-queue{position:absolute;left:12px;right:12px;bottom:-10px;height:20px;z-index:-1}
  .fw-queue i{position:absolute;left:0;right:0;bottom:0;height:100%;border-radius:0 0 16px 16px;background:#fff;border:1px solid #e8eaed;border-top:0}
  .fw-queue i:nth-child(2){left:12px;right:12px;bottom:-8px;opacity:.7}
  .fw-hint{min-height:44px;max-width:440px;text-align:center;font-size:14px;line-height:1.45;color:#6b6b68}
  .fw-hint.bad{color:#993c1d}.fw-hint.good{color:#0f6e56}
  .fw-hint .who{display:inline-flex;align-items:center;gap:6px;color:#1d1d1b;font-weight:500;margin-right:6px;vertical-align:middle}.fw-hint .who .fw-pic{width:20px;height:20px}
  .fw-pic{border-radius:50%;object-fit:cover;flex:none;background:#eef0f2}
  .fw-ini{display:inline-grid;place-items:center;font-size:12px;font-weight:500;color:#6b6b68}
  .fw-btns{position:absolute;left:50%;bottom:36px;transform:translateX(-50%);display:flex;gap:12px;z-index:3}
  .fw-btn{height:54px;min-width:180px;padding:0 22px;border-radius:14px;border:1px solid #e8eaed;background:#fff;font:inherit;font-size:15px;font-weight:500;color:#1d1d1b;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;box-shadow:0 1px 2px rgba(0,0,0,.04),0 6px 16px rgba(17,24,39,.06);transition:transform .1s}
  .fw-btn:active{transform:scale(.97)}.fw-btn:hover{background:#fafbfc}
  .fw-btn.dark{background:#1d1d1b;border-color:#1d1d1b;color:#fff}.fw-btn.dark:hover{background:#333331}
  .fw-btn kbd{font:inherit;font-size:12px;opacity:.55;border:1px solid currentColor;border-radius:5px;padding:0 5px}
  .fw-btn.pulse{animation:fw-pulse 1.2s ease infinite}
  @keyframes fw-pulse{50%{box-shadow:0 0 0 6px rgba(74,144,245,.28),0 6px 16px rgba(17,24,39,.06)}}
  .fw-btn:focus-visible,.fw-x:focus-visible{outline:2px solid #4a90f5;outline-offset:2px}
  .fw-overlay{position:absolute;inset:0;z-index:4;display:grid;place-items:center;background:rgba(246,247,249,.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
  .fw-panel{width:min(520px,calc(100vw - 32px));background:#fff;border:1px solid #e8eaed;border-radius:22px;box-shadow:0 24px 64px rgba(17,24,39,.12);padding:32px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px;animation:fw-rise .4s cubic-bezier(.2,.8,.2,1)}
  @keyframes fw-rise{from{transform:translateY(16px);opacity:0}}
  .fw-panel .kick{font-size:13px;color:#8a8a87}
  .fw-panel h2{margin:0;font-size:34px;font-weight:500;letter-spacing:-.02em;line-height:1.1}
  .fw-panel p{margin:0;font-size:15px;line-height:1.5;color:#6b6b68;max-width:400px}
  .fw-panel .row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:10px}
  .fw-panel .fw-btn{min-width:150px}
  .fw-days{display:flex;gap:6px;margin:6px 0 2px}
  .fw-days span{width:44px;height:30px;border-radius:8px;background:#eef0f2;font-size:12px;display:grid;place-items:center;color:#8a8a87}
  .fw-days span.done{background:#1d1d1b;color:#fff}.fw-days span.now{background:#fff;box-shadow:inset 0 0 0 1px #1d1d1b;color:#1d1d1b}
  .fw-stars{font-size:30px;letter-spacing:6px;color:#1d1d1b}.fw-stars s{text-decoration:none;color:#d9dce0}
  .fw-stats{display:flex;gap:24px;font-size:13px;color:#8a8a87}.fw-stats b{display:block;font-size:20px;font-weight:500;color:#1d1d1b}
  .fw-talk{position:absolute;left:50%;bottom:120px;transform:translateX(-50%);width:min(620px,calc(100vw - 32px));z-index:4;display:flex;gap:14px;align-items:flex-end;cursor:pointer;animation:fw-rise .35s cubic-bezier(.2,.8,.2,1)}
  .fw-talk .fw-pic{width:56px;height:56px;box-shadow:0 6px 16px rgba(17,24,39,.12)}
  .fw-bubble{flex:1;background:#fff;border:1px solid #e8eaed;border-radius:18px 18px 18px 6px;box-shadow:0 18px 40px rgba(17,24,39,.10);padding:18px 20px;font-size:17px;line-height:1.5;min-height:84px}
  .fw-bubble .nm{font-size:12px;color:#8a8a87;margin-bottom:4px}
  .fw-bubble .more{display:block;margin-top:8px;font-size:12px;color:#8a8a87}
  .fw-confetti{position:absolute;inset:0;pointer-events:none;z-index:5;overflow:hidden}
  .fw-confetti i{position:absolute;top:-12px;width:8px;height:12px;border-radius:2px;animation:fw-fall linear forwards}
  @keyframes fw-fall{to{transform:translate(var(--dx),110vh) rotate(var(--r))}}
  .fw-pop{position:absolute;font-size:16px;font-weight:500;color:#0f6e56;pointer-events:none;animation:fw-up .9s ease forwards;z-index:4}
  .fw-pop.bad{color:#993c1d}
  @keyframes fw-up{to{transform:translateY(-40px);opacity:0}}
  .fw-banner{position:absolute;left:50%;top:100px;transform:translateX(-50%);z-index:4;background:#1d1d1b;color:#fff;border-radius:999px;padding:10px 16px;font-size:14px;display:flex;align-items:center;gap:8px;white-space:nowrap;animation:fw-banner 2.6s ease forwards;pointer-events:none}
  .fw-banner .o{width:14px;height:14px;border-radius:50%;background:radial-gradient(circle at 30% 28%,#d6fbf4,#3fb8c9 52%,#2a64c9)}
  @keyframes fw-banner{0%{opacity:0;transform:translate(-50%,-10px)}12%,82%{opacity:1;transform:translate(-50%,0)}100%{opacity:0}}
  .fw-stage.shake{animation:fw-shake .35s}
  @media (max-width:760px){
    .fw-stage{grid-template-columns:1fr;padding:200px 16px 110px;align-content:center;gap:12px}
    .fw-score{display:none}.fw-day{flex:1}
    .fw-side{display:none}.fw-top{left:16px;right:60px;flex-wrap:wrap;gap:10px}.fw-rules{order:3;width:100%}
    .fw-gauge svg{width:90px;height:50px}.fw-gauge .val{margin-top:-18px}
    .fw-stage .fw-orb{width:64px;height:64px}
    .fw-btns{left:16px;right:16px;transform:none;bottom:20px}.fw-btn{min-width:0;flex:1}.fw-btn kbd{display:none}
    .fw-talk{bottom:100px}.fw-bubble{font-size:15px}.fw-banner{top:auto;bottom:92px;white-space:normal;width:calc(100vw - 32px);justify-content:center;text-align:center}
    .fw-cardwrap{height:180px}.fw-center{gap:12px}
  }
  @media (prefers-reduced-motion:reduce){.fw,.fw *{animation:none!important;transition:none!important}}
  `;

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const save = (k, v) => { try { localStorage.setItem("fw-" + k, JSON.stringify(v)); } catch (e) {} };
  const load = (k, d) => { try { const v = localStorage.getItem("fw-" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  let root, $ = {}, G = null, raf, timers = [], blinkIv, mode = "idle", talkQ = null;
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const clearAll = () => { timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(raf); };

  function build() {
    const style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);
    root = document.createElement("div"); root.className = "fw"; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "First week, a game");
    root.innerHTML = `
      <div class="fw-glow"></div>
      <button class="fw-x" data-fw="close" aria-label="Close game">✕</button>
      <div class="fw-top">
        <div class="fw-day"><b></b><span></span></div>
        <div class="fw-rules"></div>
        <div class="fw-gauge" aria-label="Sam's trust"><svg viewBox="0 0 120 66"><path d="M10 60 A50 50 0 0 1 110 60" fill="none" stroke="#e8eaed" stroke-width="10" stroke-linecap="round"/><path class="arc" d="M10 60 A50 50 0 0 1 110 60" fill="none" stroke="#1d1d1b" stroke-width="10" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="50" style="transition:stroke-dashoffset .4s,stroke .3s"/></svg><div class="val">50</div>Sam's trust</div>
        <div class="fw-score">Score<b>0</b></div>
      </div>
      <div class="fw-stage">
        <div class="fw-side guest"><span class="fw-mail-ic"><svg viewBox="0 0 24 24"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></svg></span><b>Reply</b>You answer it</div>
        <div class="fw-center">
          <div class="fw-orb"><i></i><i></i></div>
          <div class="fw-cardwrap"></div>
          <div class="fw-hint" aria-live="polite"></div>
        </div>
        <div class="fw-side sam">${pic("Sam")}<b>Ask Sam</b>A person decides</div>
      </div>
      <div class="fw-btns">
        <button class="fw-btn" data-fw="reply"><kbd>←</kbd>Reply</button>
        <button class="fw-btn dark" data-fw="ask">Ask Sam<kbd>→</kbd></button>
      </div>
      <div class="fw-layer"></div>`;
    document.body.appendChild(root);
    $.day = root.querySelector(".fw-day b"); $.left = root.querySelector(".fw-day span"); $.rules = root.querySelector(".fw-rules");
    $.arc = root.querySelector(".fw-gauge .arc"); $.val = root.querySelector(".fw-gauge .val"); $.score = root.querySelector(".fw-score b");
    $.stage = root.querySelector(".fw-stage"); $.orb = root.querySelector(".fw-stage .fw-orb"); $.wrap = root.querySelector(".fw-cardwrap"); $.hint = root.querySelector(".fw-hint");
    $.guest = root.querySelector(".fw-side.guest"); $.sam = root.querySelector(".fw-side.sam"); $.btns = root.querySelector(".fw-btns"); $.layer = root.querySelector(".fw-layer");
    $.reply = root.querySelector('[data-fw="reply"]'); $.ask = root.querySelector('[data-fw="ask"]');
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-fw]"); if (!b) { if (e.target.closest(".fw-talk")) advanceTalk(); return; }
      const a = b.dataset.fw;
      if (a === "close") close();
      else if (a === "reply") choose(false);
      else if (a === "ask") choose(true);
      else if (a === "go") startDay(+b.dataset.day, b.dataset.carry === "1");
      else if (a === "title") title();
      else if (a === "deck") { close(); location.href = "deck/"; }
    });
    // Swipe the card: left to reply, right to ask Sam
    let sx = null, card = null;
    root.addEventListener("pointerdown", (e) => { card = e.target.closest(".fw-card"); if (!card || mode !== "play" || G.busy) { card = null; return; } sx = e.clientX; card.style.transition = "none"; card.setPointerCapture(e.pointerId); });
    root.addEventListener("pointermove", (e) => { if (!card) return; const dx = e.clientX - sx; card.style.transform = `translateX(${dx}px) rotate(${dx / 20}deg)`; look(dx < -20 ? "l" : dx > 20 ? "r" : ""); });
    const up = (e) => { if (!card) return; const dx = e.clientX - sx; const c = card; card = null; c.style.transition = ""; c.style.transform = ""; look(""); if (Math.abs(dx) > 90) choose(dx > 0); };
    root.addEventListener("pointerup", up); root.addEventListener("pointercancel", up);
  }

  // ---------- the orb and the HUD
  const look = (d) => { $.orb.classList.remove("look-l", "look-r"); if (d) $.orb.classList.add("look-" + d); };
  const mood = (m, ms = 700) => { $.orb.classList.remove("happy", "sad"); void $.orb.offsetWidth; if (m) { $.orb.classList.add(m); later(() => $.orb.classList.remove(m), ms); } };
  function hud() {
    const d = DAYS[G.day];
    $.day.textContent = d.name + ", " + d.title; $.left.textContent = d.left;
    $.rules.innerHTML = d.rules.map((r) => `<span class="fw-chip ${G.newRules.includes(r) ? "new" : ""}">${RULES[r].name}</span>`).join("") + G.freed.map((t) => `<span class="fw-chip free">${esc(t)}</span>`).join("");
    G.newRules = [];
    $.arc.style.strokeDashoffset = 100 - G.trust; $.arc.style.stroke = G.trust < 30 ? "#d85a30" : "#1d1d1b";
    $.val.textContent = d.practice ? "Practice" : Math.round(G.trust); $.val.parentElement.classList.toggle("practice", !!d.practice);
    $.score.textContent = G.score;
  }
  const say = (html, cls = "") => { $.hint.innerHTML = html; $.hint.className = "fw-hint " + cls; };
  const samSays = (t) => `<span class="who">${pic("Sam")}Sam</span>${esc(t)}`;
  const popAt = (text, side, bad) => { const p = document.createElement("div"); p.className = "fw-pop" + (bad ? " bad" : ""); p.textContent = text; const target = getComputedStyle($.guest).display === "none" ? $.wrap : side === "l" ? $.guest : $.sam; const r = target.getBoundingClientRect(); p.style.left = r.left + r.width / 2 - 20 + "px"; p.style.top = r.top - 10 + "px"; root.appendChild(p); later(() => p.remove(), 900); };
  const banner = (text) => { const b = document.createElement("div"); b.className = "fw-banner"; b.innerHTML = `<span class="o"></span>${esc(text)}`; root.appendChild(b); later(() => b.remove(), 2600); };
  function confetti(n = 70) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("div"); c.className = "fw-confetti";
    const cols = ["#7fe0d2", "#3fb8c9", "#2f86d8", "#1d1d1b", "#d6fbf4", "#f0997b"];
    for (let i = 0; i < n; i++) { const p = document.createElement("i"); p.style.left = Math.random() * 100 + "%"; p.style.background = cols[i % cols.length]; p.style.setProperty("--dx", (Math.random() * 200 - 100) + "px"); p.style.setProperty("--r", Math.random() * 720 + "deg"); p.style.animationDuration = 1.6 + Math.random() * 1.6 + "s"; p.style.animationDelay = Math.random() * .4 + "s"; c.appendChild(p); }
    root.appendChild(c); later(() => c.remove(), 3800);
  }
  const showControls = (on) => { $.btns.style.visibility = on ? "visible" : "hidden"; };

  // ---------- screens
  function overlay(html) { $.layer.innerHTML = `<div class="fw-overlay"><div class="fw-panel">${html}</div></div>`; later(() => $.layer.querySelector(".fw-btn.dark")?.focus(), 60); }
  const dayDots = (now) => `<div class="fw-days">${DAYS.map((d, i) => `<span class="${i < load("unlocked", 0) && i !== now ? "done" : i === now ? "now" : ""}">${d.name.slice(0, 3)}</span>`).join("")}</div>`;

  function title() {
    clearAll(); mode = "title"; showControls(false); $.wrap.innerHTML = ""; say(""); talkQ = null;
    const un = Math.min(load("unlocked", 0), DAYS.length - 1);
    overlay(`<div class="fw-orb" style="width:72px;height:72px;margin-bottom:6px"><i></i><i></i></div>
      <span class="kick">A tiny game about trust</span><h2>First week</h2>
      <p>You're Sam's new inbox agent. Answer what's yours to answer, bring Sam what isn't, and earn enough trust to work on your own by event day.</p>
      ${dayDots(un)}
      <div class="row">${un > 0 ? `<button class="fw-btn" data-fw="go" data-day="0">Start over</button><button class="fw-btn dark" data-fw="go" data-day="${un}">Play ${DAYS[un].name} <kbd>↵</kbd></button>` : `<button class="fw-btn dark" data-fw="go" data-day="0">Start <kbd>↵</kbd></button>`}</div>`);
  }

  function talk(lines, done) {
    mode = "talk"; showControls(false); $.layer.innerHTML = "";
    talkQ = { lines, i: 0, done };
    const el = document.createElement("div"); el.className = "fw-talk"; el.innerHTML = `${pic("Sam")}<div class="fw-bubble" aria-live="polite"><div class="nm">Sam</div><span class="tx"></span><span class="more">Click or press Enter</span></div>`;
    $.layer.appendChild(el); typeLine();
  }
  function typeLine() {
    const tx = $.layer.querySelector(".fw-talk .tx"); if (!tx) return;
    const line = talkQ.lines[talkQ.i]; talkQ.typing = true; let n = 0; tx.textContent = "";
    const step = () => { if (!talkQ || !talkQ.typing) return; n += 2; tx.textContent = line.slice(0, n); if (n < line.length) later(step, 18); else talkQ.typing = false; };
    step();
  }
  function advanceTalk() {
    if (mode !== "talk" || !talkQ) return;
    const tx = $.layer.querySelector(".fw-talk .tx");
    if (talkQ.typing) { talkQ.typing = false; tx.textContent = talkQ.lines[talkQ.i]; return; }
    talkQ.i++;
    if (talkQ.i < talkQ.lines.length) return typeLine();
    const done = talkQ.done; talkQ = null; $.layer.innerHTML = ""; done();
  }

  // ---------- a day
  function startDay(i, carry = false) {
    clearAll(); $.layer.innerHTML = ""; talkQ = null;
    const d = DAYS[i], prev = i > 0 ? DAYS[i - 1].rules : [];
    G = { day: i, trust: 50, score: carry && G ? G.score : 0, streak: 0, best: 0, right: 0, done: 0, freed: [], newRules: d.rules.filter((r) => !prev.includes(r)), busy: true, queue: [], cur: null };
    G.queue = d.practice ? TUTORIAL.map((t) => ({ ...MAIL[t.m], hint: t.hint })) : deal(d, prev);
    hud(); $.wrap.innerHTML = ""; say(""); showControls(false);
    mode = "intro";
    overlay(`<span class="kick">${d.left}</span><h2>${d.name}</h2><p>${d.title}</p>${dayDots(i)}`);
    later(() => talk(d.intro, () => { mode = "play"; showControls(true); next(); }), 1500);
  }

  function deal(d, prev) {
    const asks = MAIL.filter((m) => m.ask && d.rules.includes(m.ask));
    const replies = MAIL.filter((m) => !m.ask && (!m.tricky || d.rules.includes(m.tricky)));
    const nAsk = Math.round(d.count * 0.45), firsts = [];
    // each new rule shows up early, with Sam pointing it out
    d.rules.filter((r) => !prev.includes(r)).forEach((r) => { const m = shuffle(asks.filter((x) => x.ask === r))[0]; if (m) firsts.push({ ...m, hint: "New rule: " + RULES[r].name.toLowerCase() + "." }); });
    const moreAsks = shuffle(asks.filter((m) => !firsts.some((o) => o.subj === m.subj))).slice(0, Math.max(0, nAsk - firsts.length));
    const reps = shuffle([...replies]).slice(0, d.count - firsts.length - moreAsks.length);
    const rest = shuffle([...moreAsks, ...reps].map((m) => ({ ...m })));
    rest.splice(1, 0, ...firsts);
    return rest.slice(0, d.count);
  }

  const timeFor = () => { const d = DAYS[G.day]; if (!d.time) return 0; return Math.max(d.minTime || 2600, d.time - G.done * 90); };

  function next() {
    cancelAnimationFrame(raf);
    if (mode !== "play") return;
    if (!G.queue.length) return endDay();
    const m = G.queue.shift(); G.cur = m; G.busy = false;
    const auto = !m.ask && G.freed.includes(m.topic), left = G.queue.length;
    $.wrap.innerHTML = `<div class="fw-card enter ${auto ? "auto" : ""} ${m.urgent ? "urgent" : ""}">
      <div class="hd">${pic(m.from)}<div class="from">${esc(m.from)}</div>${m.urgent ? `<span class="urg">Urgent</span>` : ""}</div>
      <div class="subj">${esc(m.subj)}</div><div class="body">${esc(m.body)}</div>
      ${auto ? `<div class="tag">You've earned this one. Replying on your own…</div>` : timeFor() ? `<div class="fw-timer"><i></i></div>` : ""}
    </div>${left ? `<div class="fw-queue">${left > 1 ? "<i></i><i></i>" : "<i></i>"}</div>` : ""}`;
    const card = $.wrap.querySelector(".fw-card"); requestAnimationFrame(() => requestAnimationFrame(() => card.classList.remove("enter")));
    const d = DAYS[G.day];
    if (m.hint) { say(samSays(m.hint)); if (d.practice) { $.reply.classList.toggle("pulse", !m.ask && G.done === 0); $.ask.classList.toggle("pulse", !!m.ask && G.done === 1); } }
    else later(() => { if (G && G.cur === m && !G.busy) say(`${left + 1} ${left ? "emails" : "email"} left today`); }, 900);
    if (auto) { G.busy = true; look("l"); later(() => { G.score += 5; G.done++; G.right++; hud(); popAt("+5", "l"); fly(false); }, 1300); return; }
    const dur = timeFor(); if (!dur) return;
    const bar = card.querySelector(".fw-timer i"), tm = card.querySelector(".fw-timer"), t0 = performance.now();
    const tick = (t) => { if (!G || G.busy || G.cur !== m || mode !== "play") return; const p = Math.min(1, (t - t0) / dur); bar.style.transform = `scaleX(${1 - p})`; tm.classList.toggle("low", p > 0.7); if (p >= 1) return timeout(); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
  }

  function fly(right) {
    const c = $.wrap.querySelector(".fw-card"); if (c) c.classList.add(right ? "out-r" : "out-l");
    const side = right ? $.sam : $.guest; side.classList.remove("hit"); void side.offsetWidth; side.classList.add("hit");
    look(right ? "r" : "l"); later(() => look(""), 400);
    later(next, 380);
  }

  function choose(toSam) {
    if (mode !== "play" || !G || G.busy || !G.cur) return;
    G.busy = true; cancelAnimationFrame(raf); $.reply.classList.remove("pulse"); $.ask.classList.remove("pulse");
    const m = G.cur, d = DAYS[G.day], ok = toSam === !!m.ask;
    G.done++;
    if (!ok) return wrong(m.ask ? RULES[m.ask].why : `That's in the ${m.src}. You can answer it.`, toSam);
    G.right++; G.streak++; G.best = Math.max(G.best, G.streak);
    const pts = 10 + Math.min(G.streak, 10) * 2 + (m.urgent ? 15 : 0); G.score += pts;
    G.trust = Math.min(100, G.trust + (d.practice ? 0 : 7));
    mood("happy"); popAt("+" + pts, toSam ? "r" : "l");
    say(toSam ? `Good call. ${esc(RULES[m.ask].good)}` : `Sent. The answer was in the ${esc(m.src)}.`, "good");
    if (d.freedom && G.streak % 5 === 0) earn();
    hud(); fly(toSam);
  }

  function timeout() { G.busy = true; G.done++; wrong("Too slow. That one sat in the inbox.", !!G.cur.ask, 14); }

  function wrong(why, toSam, cost = 24) {
    const d = DAYS[G.day];
    G.streak = 0; mood("sad", 900); $.stage.classList.remove("shake"); void $.stage.offsetWidth; $.stage.classList.add("shake");
    if (G.freed.length && d.freedom) banner(`Sam took back: ${G.freed.pop()}`);
    say(samSays(why), "bad");
    if (!d.practice) { G.trust = Math.max(0, G.trust - cost); popAt("−" + cost, toSam ? "r" : "l", true); }
    hud();
    // In practice, mistakes are explained, then the email goes where it should
    later(() => { if (!d.practice && G.trust <= 0) return lost(); fly(!!G.cur.ask); }, d.practice ? 2400 : 1500);
  }

  function earn() {
    const topics = [...new Set(MAIL.filter((m) => !m.ask && (!m.tricky || DAYS[G.day].rules.includes(m.tricky))).map((m) => m.topic))].filter((t) => !G.freed.includes(t));
    if (!topics.length) return;
    const t = topics[Math.floor(Math.random() * topics.length)]; G.freed.push(t);
    banner(`Freedom earned: ${t}. You'll handle those yourself.`); confetti(30);
  }

  function lost() {
    clearAll(); mode = "over"; showControls(false); $.wrap.innerHTML = ""; say("");
    overlay(`<span class="kick">${DAYS[G.day].name}</span><h2>Back to draft mode</h2>
      <p>Sam stopped trusting your calls and switched you back to drafts. Trust takes a while to earn, and one bad run to lose.</p>
      <div class="row"><button class="fw-btn" data-fw="title">Menu</button><button class="fw-btn dark" data-fw="go" data-day="${G.day}">Try ${DAYS[G.day].name} again <kbd>↵</kbd></button></div>`);
  }

  function endDay() {
    clearAll(); mode = "dayend"; showControls(false); $.wrap.innerHTML = ""; say("");
    const d = DAYS[G.day], acc = G.right / Math.max(1, G.done), stars = acc >= 0.95 ? 3 : acc >= 0.8 ? 2 : 1;
    save("unlocked", Math.max(load("unlocked", 0), G.day + 1)); save("best", Math.max(load("best", 0), G.score));
    if (G.day === DAYS.length - 1) return ending(stars);
    confetti();
    const nd = G.day + 1;
    talk([d.outro], () => {
      mode = "dayend";
      overlay(`<span class="kick">${d.name} done</span><h2>${DONE_TITLES[G.day]}</h2>
        <div class="fw-stars">${"★".repeat(stars)}<s>${"★".repeat(3 - stars)}</s></div>
        <div class="fw-stats"><span><b>${G.right}/${G.done}</b>Right</span><span><b>${G.best}</b>Best run</span><span><b>${G.score}</b>Score</span></div>
        ${dayDots(nd)}
        <div class="row"><button class="fw-btn" data-fw="go" data-day="${G.day}">Replay</button><button class="fw-btn dark" data-fw="go" data-day="${nd}" data-carry="1">${DAYS[nd].name} <kbd>↵</kbd></button></div>`);
    });
  }

  function ending(stars) {
    confetti(140);
    talk(["That was the busiest day of the year, and I spent it at the event, not in my inbox.", "You know what? I'm turning draft mode off.", "See you Monday."], () => {
      mode = "end";
      overlay(`<div class="fw-orb happy" style="width:72px;height:72px;margin-bottom:6px"><i></i><i></i></div>
        <span class="kick">Friday, Fernway Forum</span><h2>Sam let go.</h2>
        <p>You earned it the way trust is earned: one right call at a time, with someone watching until they didn't need to.</p>
        <div class="fw-stars">${"★".repeat(stars)}<s>${"★".repeat(3 - stars)}</s></div>
        <div class="fw-stats"><span><b>${G.score}</b>Score</span><span><b>${load("best", 0)}</b>Best</span></div>
        <div class="row"><button class="fw-btn" data-fw="title">Play again</button><button class="fw-btn dark" data-fw="deck">See the presentation</button></div>`);
    });
  }

  // ---------- keys, open and close
  function key(e) {
    if (!root || root.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); return close(); }
    if (mode === "talk" && (e.key === "Enter" || e.key === " " || e.key === "ArrowRight")) { e.preventDefault(); return advanceTalk(); }
    if (mode === "play") {
      if (e.key === "ArrowLeft" || e.key === "a") { e.preventDefault(); choose(false); }
      else if (e.key === "ArrowRight" || e.key === "l") { e.preventDefault(); choose(true); }
      return;
    }
    if (e.key === "Enter") { const b = $.layer.querySelector(".fw-btn.dark"); if (b) { e.preventDefault(); b.click(); } }
  }

  function open() {
    if (!root) build();
    root.hidden = false; document.body.style.overflow = "hidden"; G = null;
    addEventListener("keydown", key);
    clearInterval(blinkIv); blinkIv = setInterval(() => { root.querySelectorAll(".fw-orb").forEach((o) => { o.classList.add("blink"); setTimeout(() => o.classList.remove("blink"), 130); }); }, 3400);
    title();
  }
  function close() {
    clearAll(); clearInterval(blinkIv); mode = "idle"; talkQ = null;
    root.hidden = true; document.body.style.overflow = ""; removeEventListener("keydown", key);
  }

  window.__needsYou = { open };
  open();
})();
