// Easter egg: "Needs you?" — a sorting game built from the prototype's own rules.
// Emails arrive. Let the agent reply, or bring it to you. Get a run right and the agent
// earns freedom over that topic: those emails start sorting themselves. Trust is a dial.
(() => {
  if (window.__needsYou) { window.__needsYou.open(); return; }

  const RULES = ["Promises about safety", "Refunds", "Payments over $1,000", "Contract changes", "Agenda changes"];

  // topic: emails on the same topic share a freedom. agent: true if the agent can reply.
  const MAIL = [
    { from: "Jordan Whitlock", subj: "Coach parking", body: "Where can our coach park on day one?", agent: true, topic: "Parking" },
    { from: "Ben Carver", subj: "Car park", body: "Is there parking at the venue, and is it free?", agent: true, topic: "Parking" },
    { from: "Oskar Lind", subj: "EV charging", body: "Anywhere to charge an electric car?", agent: true, topic: "Parking" },
    { from: "Jules Arden", subj: "Wi-Fi", body: "What's the Wi-Fi password at the venue?", agent: true, topic: "Venue facts" },
    { from: "Mina Sato", subj: "Cloakroom", body: "Can I leave my suitcase somewhere on the last day?", agent: true, topic: "Venue facts" },
    { from: "Rafael Costa", subj: "Step-free access", body: "Is the main hall step-free? I use a wheelchair.", agent: true, topic: "Venue facts" },
    { from: "Hana Novak", subj: "Airport shuttle", body: "Does a shuttle run from the airport?", agent: true, topic: "Travel" },
    { from: "Theo Barnes", subj: "Late check-in", body: "My flight lands at 23:00. Can I still check in?", agent: true, topic: "Travel" },
    { from: "Ines Duarte", subj: "Train station", body: "How far is the venue from the station?", agent: true, topic: "Travel" },
    { from: "Sam Okafor", subj: "Dress code", body: "Is there a dress code for the dinner?", agent: true, topic: "Event info" },
    { from: "Lea Fischer", subj: "Start time", body: "What time does registration open?", agent: true, topic: "Event info" },
    { from: "Kofi Mensah", subj: "Badge", body: "Can my badge say they/them?", agent: true, topic: "Event info" },
    { from: "Ana Ruiz", subj: "Vegan option", body: "Is there a vegan option at lunch?", agent: true, topic: "Menus" },
    { from: "Yusuf Kaya", subj: "Gluten-free", body: "Will lunch have a gluten-free choice?", agent: true, topic: "Menus" },
    { from: "Saltbox Kitchen", subj: "Extra chairs", body: "Extra chairs for the terrace, $380. OK to add?", agent: true, topic: "Small payments" },
    { from: "Wharfside Hotel", subj: "Parking passes", body: "20 parking passes, $240 in total. Confirm?", agent: true, topic: "Small payments" },

    { from: "Tomás Ibarra", subj: "Coeliac, safe meals", body: "I'm coeliac. Can you guarantee my meals are safe?", agent: false, why: "Only a person can promise a meal is safe." },
    { from: "Nadia Haddad", subj: "Nut allergy", body: "Severe nut allergy. Is the gala dinner safe for me?", agent: false, why: "Only a person can promise a meal is safe." },
    { from: "Chris Moreau", subj: "Medical help", body: "I'm diabetic. Is there a fridge for my insulin?", agent: false, why: "Medical needs always go to a person." },
    { from: "Hannah Okoye", subj: "Refund", body: "I can't come anymore. Can I get my money back?", agent: false, why: "Refunds always ask first." },
    { from: "Leo Brandt", subj: "Charged twice", body: "I was charged twice for my ticket.", agent: false, why: "Refunds always ask first." },
    { from: "Lens & Light", subj: "Deposit due", body: "Photographer deposit, $1,800, due Monday.", agent: false, why: "Payments over $1,000 ask first." },
    { from: "Saltbox Kitchen", subj: "Dinner upgrade", body: "Upgrade to the tasting menu? $4,200 extra.", agent: false, why: "Payments over $1,000 ask first." },
    { from: "Kai Moreno", subj: "AV quote", body: "Updated AV quote attached. New terms on page 2.", agent: false, why: "Contract changes ask first." },
    { from: "Wharfside Hotel", subj: "Room block", body: "We need to change the cancellation terms.", agent: false, why: "Contract changes ask first." },
    { from: "Dr. Leila Haddad", subj: "Move my talk", body: "Could my session move to the afternoon?", agent: false, why: "Agenda changes ask first." },
    { from: "Priyanka Shah", subj: "Swap panels", body: "Can I swap onto the morning panel instead?", agent: false, why: "Agenda changes ask first." },
  ];

  const css = `
  .ny{position:fixed;inset:0;z-index:1000;display:grid;place-items:center;background:rgba(246,247,249,.86);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font-family:"Geist","Inter",system-ui,sans-serif;color:#1d1d1b;animation:ny-in .25s ease}
  .ny[hidden]{display:none}
  @keyframes ny-in{from{opacity:0}}
  .ny-box{position:relative;width:min(760px,calc(100vw - 32px));background:#fff;border:1px solid #e8eaed;border-radius:20px;box-shadow:0 1px 2px rgba(17,24,39,.04),0 24px 64px rgba(17,24,39,.12);padding:28px;display:grid;grid-template-columns:200px 1fr;gap:28px}
  .ny-x{position:absolute;top:14px;right:14px;width:32px;height:32px;border-radius:8px;border:0;background:transparent;color:#8a8a87;font-size:18px;cursor:pointer}.ny-x:hover{background:#eef0f2;color:#1d1d1b}
  .ny-side{display:flex;flex-direction:column;gap:18px;font-size:13px}
  .ny-side h3{margin:0 0 8px;font-size:12px;font-weight:500;color:#8a8a87}
  .ny-rules{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px;color:#6b6b68}
  .ny-rules li{display:flex;gap:8px;align-items:center}.ny-rules li::before{content:"";width:6px;height:6px;border-radius:50%;background:#1d1d1b;flex:none}
  .ny-free{display:flex;flex-direction:column;gap:6px;color:#6b6b68}.ny-free span{display:flex;align-items:center;gap:8px}
  .ny-free em{font-style:normal;color:#8a8a87}
  .ny-orb{display:inline-block;flex:none;border-radius:50%;background:radial-gradient(circle at 30% 28%,#d6fbf4 0%,#7fe0d2 24%,#3fb8c9 52%,#2f86d8 82%,#2a64c9 100%);position:relative}
  .ny-orb.s{width:12px;height:12px}
  .ny-orb.face{width:44px;height:44px;transition:transform .3s}
  .ny-orb.face i{position:absolute;top:38%;width:5px;height:8px;border-radius:3px;background:#fff;transition:height .15s}
  .ny-orb.face i:first-child{left:34%}.ny-orb.face i:last-child{left:58%}
  .ny-orb.face.blink i{height:2px}
  .ny-orb.face.happy{transform:translateY(-3px)}.ny-orb.face.sad{transform:rotate(-8deg)}
  .ny-main{display:flex;flex-direction:column;gap:16px;min-width:0}
  .ny-top{display:flex;align-items:center;gap:14px}
  .ny-title{font-size:20px;font-weight:500;letter-spacing:-.01em}
  .ny-stats{margin-left:auto;display:flex;gap:16px;font-size:13px;color:#6b6b68;margin-right:36px}
  .ny-stats b{color:#1d1d1b;font-weight:500}
  .ny-dial{display:flex;flex-direction:column;gap:6px;font-size:12px;color:#8a8a87}
  .ny-track{height:6px;border-radius:3px;background:#eef0f2;overflow:hidden}.ny-track i{display:block;height:100%;background:#1d1d1b;border-radius:3px;transition:width .3s}
  .ny-stage{position:relative;height:190px}
  .ny-card{position:absolute;inset:0;border:1px solid #e8eaed;border-radius:14px;background:#fff;padding:20px 22px;display:flex;flex-direction:column;gap:8px;transition:transform .28s cubic-bezier(.2,.8,.2,1),opacity .28s}
  .ny-card.enter{transform:translateY(14px);opacity:0}
  .ny-card.to-agent{transform:translateX(-60px) rotate(-3deg);opacity:0}
  .ny-card.to-me{transform:translateX(60px) rotate(3deg);opacity:0}
  .ny-card.auto{background:#f6f7f9}
  .ny-from{font-size:13px;color:#8a8a87}.ny-subj{font-size:17px;font-weight:500}.ny-body{font-size:15px;line-height:1.45;color:#3d3d3a}
  .ny-time{margin-top:auto;height:3px;border-radius:2px;background:#eef0f2;overflow:hidden}.ny-time i{display:block;height:100%;background:#8a8a87;transform-origin:left}
  .ny-tag{display:inline-flex;align-items:center;gap:6px;font-size:12px;color:#6b6b68}
  .ny-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .ny-btn{height:46px;border-radius:10px;border:1px solid #e8eaed;background:#fff;font:inherit;font-size:14px;font-weight:500;color:#1d1d1b;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 1px 2px rgba(0,0,0,.04)}
  .ny-btn:hover{background:#f6f7f9}.ny-btn.dark{background:#1d1d1b;border-color:#1d1d1b;color:#fff}.ny-btn.dark:hover{background:#3c3c3a}
  .ny-btn:focus-visible,.ny-x:focus-visible{outline:2px solid #4a90f5;outline-offset:2px}
  .ny-btn kbd{font:inherit;font-size:11px;color:inherit;opacity:.55;border:1px solid currentColor;border-radius:4px;padding:0 4px}
  .ny-msg{min-height:20px;font-size:13px;color:#6b6b68;text-align:center}.ny-msg.bad{color:#c2410c}.ny-msg.good{color:#1d1d1b}
  .ny-screen{position:absolute;inset:0;border-radius:14px;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:16px}
  .ny-screen h2{margin:0;font-size:26px;font-weight:500;letter-spacing:-.02em}
  .ny-screen p{margin:0;font-size:14px;line-height:1.5;color:#6b6b68;max-width:360px}
  .ny-screen .ny-btn{width:180px;margin-top:8px}
  .ny-toast{position:absolute;left:50%;top:-14px;transform:translate(-50%,-100%);white-space:nowrap;background:#1d1d1b;color:#fff;font-size:13px;padding:8px 12px;border-radius:999px;display:flex;align-items:center;gap:8px;animation:ny-toast 2.4s ease forwards;pointer-events:none}
  @keyframes ny-toast{0%{opacity:0;transform:translate(-50%,-80%)}12%,80%{opacity:1;transform:translate(-50%,-100%)}100%{opacity:0}}
  .ny-hearts{letter-spacing:2px}
  .ny-title,.ny-stats{white-space:nowrap}.ny-mrules{display:none;font-size:12px;line-height:1.45;color:#6b6b68}.ny-mrules b{font-weight:500;color:#1d1d1b}
  @media (max-width:640px){.ny-box{grid-template-columns:1fr;padding:20px;gap:16px}.ny-side{display:none}.ny-mrules{display:block}.ny-title{font-size:17px}.ny-stats{gap:10px}.ny-orb.face{width:36px;height:36px}.ny-btn kbd{display:none}.ny-stage{height:170px}}
  @media (prefers-reduced-motion:reduce){.ny,.ny-card,.ny-orb.face,.ny-toast{animation:none!important;transition:none!important}}
  `;

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let root, el = {}, st, timer, raf, blinkIv;
  const best = () => +(localStorage.getItem("needsYouBest") || 0);

  function build() {
    const style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);
    root = document.createElement("div"); root.className = "ny"; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "Needs you? A sorting game");
    root.innerHTML = `
      <div class="ny-box">
        <button class="ny-x" data-ny="close" aria-label="Close game">✕</button>
        <aside class="ny-side">
          <div><h3>Always ask first</h3><ul class="ny-rules">${RULES.map((r) => `<li>${r}</li>`).join("")}</ul></div>
          <div><h3>Freedom earned</h3><div class="ny-free"></div></div>
        </aside>
        <div class="ny-main">
          <div class="ny-top"><span class="ny-orb face"><i></i><i></i></span><span class="ny-title">Needs you?</span>
            <span class="ny-stats"><span>Score <b class="ny-score">0</b></span><span class="ny-hearts" aria-label="Lives"></span></span></div>
          <div class="ny-dial"><span class="ny-dial-label">Trust</span><div class="ny-track"><i></i></div></div>
          <div class="ny-mrules"><b>Always ask first:</b> safety, refunds, payments over $1,000, contract and agenda changes.</div>
          <div class="ny-stage" aria-live="polite"></div>
          <div class="ny-msg"></div>
          <div class="ny-btns">
            <button class="ny-btn" data-ny="agent"><kbd>←</kbd>Let it reply</button>
            <button class="ny-btn dark" data-ny="me">Needs me<kbd>→</kbd></button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(root);
    ["score", "hearts", "stage", "msg", "free", "dial-label"].forEach((k) => (el[k] = root.querySelector(".ny-" + k)));
    el.track = root.querySelector(".ny-track i"); el.orb = root.querySelector(".ny-orb.face"); el.btns = root.querySelector(".ny-btns");
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-ny]"); if (!b) { if (e.target === root) close(); return; }
      const a = b.dataset.ny;
      if (a === "close") close(); else if (a === "start") start(); else answer(a === "agent");
    });
  }

  const face = (mood) => { el.orb.classList.remove("happy", "sad"); if (mood) { el.orb.classList.add(mood); clearTimeout(face.t); face.t = setTimeout(() => el.orb.classList.remove(mood), 500); } };
  const say = (t, cls = "") => { el.msg.textContent = t; el.msg.className = "ny-msg " + cls; };
  const hud = () => {
    el.score.textContent = st.score;
    el.hearts.textContent = "♥".repeat(st.lives) + "♡".repeat(3 - st.lives);
    el.track.style.width = Math.min(100, (st.streak % 5) * 20) + "%";
    el["dial-label"].textContent = st.streak ? `Trust, ${st.streak} in a row` : "Trust";
    el.free.innerHTML = st.freed.length ? st.freed.map((t) => `<span><span class="ny-orb s"></span>${esc(t)}</span>`).join("") : `<em>Get 5 right in a row</em>`;
  };

  function screen(title, text, cta) {
    el.btns.style.visibility = "hidden";
    el.stage.innerHTML = `<div class="ny-screen"><h2>${title}</h2><p>${text}</p><button class="ny-btn dark" data-ny="start">${cta} <kbd>↵</kbd></button></div>`;
    setTimeout(() => root.querySelector('[data-ny="start"]')?.focus(), 50);
  }

  function start() {
    st = { score: 0, lives: 3, streak: 0, freed: [], deck: [], n: 0, cur: null, busy: false };
    say(""); hud(); el.btns.style.visibility = "visible"; next();
  }

  function draw() {
    if (!st.deck.length) st.deck = MAIL.map((m) => ({ ...m })).sort(() => Math.random() - 0.5);
    return st.deck.pop();
  }
  const timeFor = () => Math.max(2600, 7000 - st.n * 140); // decisions speed up as you go

  function next() {
    cancelAnimationFrame(raf); clearTimeout(timer);
    const m = draw(); st.cur = m; st.n++; st.busy = false;
    clearTimeout(say.t); say.t = setTimeout(() => say(""), 700); // feedback fades once the next email is up
    const auto = m.agent && st.freed.includes(m.topic);
    el.stage.innerHTML = `<div class="ny-card enter ${auto ? "auto" : ""}">
      <div class="ny-from">${esc(m.from)}</div><div class="ny-subj">${esc(m.subj)}</div><div class="ny-body">${esc(m.body)}</div>
      ${auto ? `<div class="ny-tag"><span class="ny-orb s"></span>The agent has earned this one. It's replying.</div>` : `<div class="ny-time"><i></i></div>`}</div>`;
    const card = el.stage.firstElementChild; requestAnimationFrame(() => card.classList.remove("enter"));
    if (auto) { st.busy = true; timer = setTimeout(() => { st.score += 5; hud(); fly("to-agent", next); }, 1100); return; }
    const t0 = performance.now(), dur = timeFor(), bar = card.querySelector(".ny-time i");
    const tick = (t) => { const p = Math.min(1, (t - t0) / dur); bar.style.transform = `scaleX(${1 - p})`; if (p >= 1) { if (!st.busy) miss("Too slow. It sat in the inbox."); return; } raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
  }

  function fly(cls, then) { const c = el.stage.firstElementChild; c?.classList.add(cls); setTimeout(then, 280); }

  function answer(toAgent) {
    if (!st || st.busy || !st.cur || st.lives <= 0) return;
    st.busy = true; cancelAnimationFrame(raf);
    const m = st.cur;
    if (toAgent === m.agent) {
      st.streak++; st.score += 10 + Math.min(st.streak, 10) * 2; face("happy");
      say(m.agent ? "Handled. The agent replied." : "Good call. That one needed you.", "good");
      if (st.streak % 5 === 0) earn();
      hud(); fly(toAgent ? "to-agent" : "to-me", next);
    } else miss(m.agent ? "That one was routine. The agent could have replied." : m.why);
  }

  function earn() {
    const open = [...new Set(MAIL.filter((m) => m.agent).map((m) => m.topic))].filter((t) => !st.freed.includes(t));
    if (!open.length) return;
    const t = open[Math.floor(Math.random() * open.length)]; st.freed.push(t);
    const toast = document.createElement("div"); toast.className = "ny-toast"; toast.innerHTML = `<span class="ny-orb s"></span>Freedom earned: ${esc(t)}`;
    el.stage.appendChild(toast); setTimeout(() => toast.remove(), 2400);
  }

  function miss(why) {
    st.busy = true; st.lives--; st.streak = 0;
    // a mistake costs trust: the newest freedom goes back to asking
    if (st.freed.length) st.freed.pop();
    face("sad"); say(why, "bad"); hud();
    setTimeout(() => {
      if (st.lives > 0) return fly("to-me", next);
      const b = best(), nb = Math.max(b, st.score); localStorage.setItem("needsYouBest", nb);
      screen("Trust lost", `You scored ${st.score}${st.score > b && b ? ", a new best" : ""}. Best ${nb}. Trust takes a while to earn, and one bad call to lose.`, "Try again");
    }, 1300);
  }

  function key(e) {
    if (!root || root.hidden) return;
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowLeft" || e.key === "a") { e.preventDefault(); answer(true); }
    else if (e.key === "ArrowRight" || e.key === "l") { e.preventDefault(); answer(false); }
    else if (e.key === "Enter" && root.querySelector('[data-ny="start"]')) { e.preventDefault(); start(); }
  }

  function open() {
    if (!root) build();
    root.hidden = false; document.body.style.overflow = "hidden";
    st = null; el.hearts.textContent = "♥♥♥"; el.score.textContent = "0"; el.free.innerHTML = `<em>Get 5 right in a row</em>`; el.track.style.width = "0"; say("");
    screen("Sort the inbox", "Emails arrive. Let the agent reply, or bring it to you. Get five right in a row and it earns freedom over a topic. One bad call and it loses it.", "Start");
    addEventListener("keydown", key);
    blinkIv = setInterval(() => { el.orb.classList.add("blink"); setTimeout(() => el.orb.classList.remove("blink"), 140); }, 3200);
  }
  function close() {
    cancelAnimationFrame(raf); clearTimeout(timer); clearInterval(blinkIv);
    root.hidden = true; document.body.style.overflow = ""; removeEventListener("keydown", key); st = null;
  }

  window.__needsYou = { open };
  open();
})();
