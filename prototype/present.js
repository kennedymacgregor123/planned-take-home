// Presentation mode: open with ?present. The caption tells the story; an outline marks the next click.
// Clicking the outlined thing moves the story on. → continues once a scene's clicks are done,
// or jumps to the next scene from a clean state. ← goes back a scene. H hides the guide.
(() => {
  const params = new URLSearchParams(location.search);
  if (!params.has("present") && !params.has("shot") && !params.has("demo")) return;

  // Track the app's timers so jumping scenes stops anything still animating
  const nativeTimeout = window.setTimeout.bind(window);
  const timers = new Set();
  window.setTimeout = (fn, ms, ...args) => {
    const id = nativeTimeout(() => { timers.delete(id); fn(...args); }, ms);
    timers.add(id);
    return id;
  };
  const clearTimers = () => { timers.forEach(clearTimeout); timers.clear(); };

  // A clean copy of everything a scene can change
  state.setup = "empty"; state.sel = null;
  const SNAP = structuredClone({ state, ITEMS, KNOW });
  const restore = () => {
    clearTimers();
    const s = structuredClone(SNAP);
    Object.keys(state).forEach((k) => delete state[k]);
    Object.assign(state, s.state);
    ITEMS.splice(0, ITEMS.length, ...s.ITEMS);
    Object.keys(KNOW).forEach((k) => (KNOW[k] = s.KNOW[k]));
  };
  const live = () => { state.holdAll = false; state.setup = null; state.settings = false; state.aiBar = false; state.view = "needs"; state.sel = "today"; };
  const $ = (sel) => () => document.querySelector(sel);

  // Each scene: the story line, the state it starts from when jumped to, and the clicks that tell it
  const SCENES = [
    {
      text: "Day one. The agent knows nothing about Sam's events yet. Trust starts with giving it context.",
      go() { state.setup = "empty"; },
      clicks: [$(".setup-go")],
    },
    {
      text: "Setup is a conversation. The agent asks for what it needs: the inbox, the docs, and what it's allowed to touch.",
      go() { state.setup = "guide"; state.settings = true; state.aiBar = "guide"; state.briefEv = "fw"; guideStart(); },
      clicks: [$('[data-guide="connect"]'), $("[data-guidesend]"), $('[data-guidereply="Yes, only read them"]'), $('[data-guidereply="That\'s everything"]'), $('.ai-msgs [data-guide="test"]')],
    },
    {
      text: "Before anything goes out, Sam tries it. Nothing is sent, and Good or Not good teaches it.",
      go() { state.setup = "guide"; state.inboxConnected = true; state.docsAdded = true; state.guideStage = "live"; state.settings = true; state.test = "done"; },
      clicks: [$(".test-idea"), $('[data-testrate$=":good"]'), $('[data-test="close"]')],
    },
    {
      text: "Switched on, it starts in draft mode. It sorts new emails and drafts replies, but nothing goes out until Sam sends it.",
      go() { state.setup = "guide"; state.inboxConnected = true; state.docsAdded = true; state.guideStage = "live"; state.settings = true; },
      clicks: [$('.setup-empty [data-guide="live"]')],
      ready: () => !state.revealing, // let the inbox finish sorting before moving on
    },
    {
      text: "When it brings something to Sam, it says why, and what it already checked. Sam just decides.",
      go() { live(); },
      clicks: [$('[data-sel="a1"]'), $('[data-send="a1"]')],
    },
    {
      text: "Weeks later, Sam turns draft mode off. When it gets something wrong, Sam corrects it once, and can send emails like it to Sam from now on.",
      go() { live(); },
      enter() { state.holdAll = false; }, // runs even when carried on from the scene before
      clicks: [$('[data-view="all"]'), $('[data-sel="h2"]'), $('[data-correct="h2"]'), $(".stop-like"), $('[data-send="h2"]')],
    },
    {
      text: "Handing a thread to Noa? The agent writes the handover, so she doesn't start cold.",
      go() { live(); },
      clicks: [$('[data-sel="s1"]'), $(".thread-head [data-more]"), $('[data-delegate="s1:Noa"]'), $("[data-hosend]")],
    },
    {
      text: "Trust is earned. Each rule shows its record, and the agent asks for more freedom, or less.",
      go() { live(); },
      clicks: [$('[data-settings="toggle"]'), $('[data-brief="decide"]'), $('[data-suggest="sg1:yes"]')],
    },
  ];

  // ?demo plays the highlights by itself, for the cover page: a cursor makes the walkthrough's clicks.
  // Each step tells the page around it what is happening, so it can caption it.
  if (params.has("demo")) {
    window.NO_TODAY = true;
    document.documentElement.classList.add("demo-mode");
    // Inside the cover page's frame, scrolling or focusing must never move the page around it:
    // scroll only the panel an element sits in
    const within = (el) => {
      for (let box = el.parentElement; box && box !== document.body; box = box.parentElement) {
        if (!/(auto|scroll)/.test(getComputedStyle(box).overflowY) || box.scrollHeight <= box.clientHeight) continue;
        const r = el.getBoundingClientRect(), b = box.getBoundingClientRect();
        if (r.top < b.top + 8) box.scrollTop -= b.top + 8 - r.top;
        else if (r.bottom > b.bottom - 8) box.scrollTop += r.bottom - b.bottom + 8;
        return;
      }
    };
    Element.prototype.scrollIntoView = function () { within(this); };
    const focus = HTMLElement.prototype.focus;
    HTMLElement.prototype.focus = function (o) { focus.call(this, { ...o, preventScroll: true }); within(this); };
    // The page around can jump to a step: every pending wait is cut short, and that step starts from its own state
    const SKIP = Symbol("skip"), waits = new Set();
    let jumpTo = null;
    const sleep = (ms) => new Promise((r, j) => {
      if (jumpTo !== null) return j(SKIP);
      const w = { cut: () => { clearTimeout(t); waits.delete(w); j(SKIP); } };
      const t = nativeTimeout(() => { waits.delete(w); r(); }, ms);
      waits.add(w);
    });
    addEventListener("message", (e) => {
      if (e.source !== parent || typeof e.data?.demoGo !== "number") return;
      jumpTo = e.data.demoGo; [...waits].forEach((w) => w.cut());
    });
    const until = async (fn, max = 8000) => { const t0 = performance.now(); while (performance.now() - t0 < max) { const v = fn(); if (v) return v; await sleep(80); } return null; };
    const cur = document.createElement("div");
    cur.className = "demo-cursor";
    cur.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 3l14 8-6.2 1.6L10 19z"/></svg>';
    document.body.append(cur);
    const moveTo = async (el) => {
      within(el);
      await sleep(80);
      const r = el.getBoundingClientRect();
      cur.style.transform = `translate(${r.left + Math.min(r.width / 2, 60)}px, ${r.top + r.height / 2}px)`;
      await sleep(800);
    };
    const tap = async (sel, after = 1100) => {
      const el = await until(() => document.querySelector(sel));
      if (!el) return;
      await moveTo(el);
      cur.classList.add("down"); await sleep(150); cur.classList.remove("down");
      el.click(); await sleep(after);
    };
    const say = (i) => parent.postMessage({ demo: i }, "*");
    const STEPS = [
      async () => { // emails arrive and get sorted
        restore(); SCENES[3].go(); render(); await sleep(900);
        await tap('.setup-empty [data-guide="live"]', 400);
        await until(() => !state.revealing, 20000); await sleep(1200);
      },
      async () => { // a handoff says why (a few weeks in: draft mode is off)
        if (state.holdAll) { state.holdAll = false; render(); await sleep(300); }
        await tap('[data-sel="a1"]', 3200);
        await tap('[data-send="a1"]', 1800);
      },
      async () => { // correct it once
        await tap('[data-view="all"]', 700);
        await tap('[data-sel="h2"]', 1600);
        await tap('[data-correct="h2"]', 1600);
        await tap(".stop-like", 900);
        await tap('[data-send="h2"]', 1800);
      },
      async () => { // the handover writes itself
        await tap('[data-sel="s1"]', 1400);
        await tap(".thread-head [data-more]", 600);
        await tap('[data-delegate="s1:Noa"]', 2600);
        await tap("[data-hosend]", 1600);
      },
      async () => { // freedom, rule by rule
        await tap('[data-settings="toggle"]', 900);
        await tap('[data-brief="decide"]', 2400);
        await tap('[data-suggest="sg1:yes"]', 3000);
      },
    ];
    // Steps after the first pick up from a sorted inbox
    const prep = (i) => {
      restore();
      if (i === 0) return;
      Object.assign(state, { holdAll: false, setup: null, settings: false, test: null, aiBar: false, live: true, inboxConnected: true, docsAdded: true, guideStage: "live", revealing: false, reveal: ITEMS.length, view: "needs", sel: null });
      render();
    };
    (async () => {
      let i = 0;
      for (;;) {
        let jumped = false;
        if (jumpTo !== null) { i = jumpTo; jumpTo = null; jumped = true; }
        say(i);
        try {
          if (jumped) { prep(i); await sleep(500); }
          await STEPS[i]();
          i = (i + 1) % STEPS.length;
        } catch (err) { if (err !== SKIP) throw err; }
      }
    })();
    return;
  }

  // ?shot=name opens one screen with no guide on top, for the deck and the cover page
  if (params.has("shot")) {
    const item = (id) => ITEMS.find((c) => c.id === id);
    const SHOTS = {
      setup() { state.setup = "empty"; },
      guide() { SCENES[1].go(); },
      test() { SCENES[2].go(); },
      today() { live(); },
      needs() { live(); state.sel = "a1"; },
      correct() { live(); state.view = "all"; state.sel = "h2"; state.correcting = "h2"; state.drafts["h2:fix"] = CORRECTIONS.h2.draft; state.stopLike.h2 = true; },
      handover() { live(); state.sel = "s1"; state.handover = { id: "s1", to: "Noa", text: handoverDraft(item("s1")) }; },
      know() { live(); state.settings = true; state.briefTab = "know"; },
      can() { live(); state.settings = true; state.briefTab = "can"; },
      rules() { live(); state.settings = true; state.briefTab = "decide"; },
    };
    restore(); (SHOTS[params.get("shot")] || SHOTS.today)(); render();
    return;
  }

  // The guide: a docked ink caption, and an outline around the next click
  const tip = document.createElement("div");
  tip.className = "tour-tip";
  const ring = document.createElement("div");
  ring.className = "tour-ring";
  document.body.append(ring, tip);

  // Drag the caption anywhere, so it never blocks what you are showing. It stays where you leave it.
  try { const p = JSON.parse(localStorage.getItem("tourTip") || "null"); if (p) Object.assign(tip.style, { left: p.x + "px", top: p.y + "px", bottom: "auto" }); } catch (e) {}
  tip.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    const r = tip.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
    tip.setPointerCapture(e.pointerId); tip.classList.add("dragging");
    const move = (ev) => {
      const x = Math.max(8, Math.min(innerWidth - r.width - 8, ev.clientX - dx)), y = Math.max(8, Math.min(innerHeight - r.height - 8, ev.clientY - dy));
      Object.assign(tip.style, { left: x + "px", top: y + "px", bottom: "auto" });
    };
    const up = () => {
      tip.removeEventListener("pointermove", move); tip.classList.remove("dragging");
      try { localStorage.setItem("tourTip", JSON.stringify({ x: parseFloat(tip.style.left), y: parseFloat(tip.style.top) })); } catch (e) {}
    };
    tip.addEventListener("pointermove", move); tip.addEventListener("pointerup", up, { once: true });
    e.preventDefault();
  });
  tip.addEventListener("click", (e) => {
    e.stopPropagation();
    if (e.target.closest(".tt-redo")) show(at); // start this step over from its own clean state
    else if (e.target.closest(".tt-next.on")) show(at === SCENES.length - 1 ? 0 : at + 1, at === SCENES.length - 1);
    else if (e.target.closest(".tt-prev") && at > 0) show(at - 1);
    else if (e.target.closest(".tt-fwd") && at < SCENES.length - 1) show(at + 1, !isDone());
  }); // dragging the caption never counts as a click in the app

  let at = Math.max(0, Math.min(SCENES.length - 1, (parseInt(params.get("present"), 10) || 1) - 1));
  let step = 0, hidden = false, lastTarget = null;

  const isDone = () => step >= SCENES[at].clicks.length && (!SCENES[at].ready || SCENES[at].ready());
  let shownDone = null, lost = false, shownLost = false, lostSince = null, stray = false;
  const caption = () => {
    const done = isDone(), clicked = step >= SCENES[at].clicks.length, last = at === SCENES.length - 1; shownDone = done; shownLost = lost;
    const next = clicked ? `<button class="tt-next ${done ? "on" : ""}" ${done ? "" : "disabled"}>${done ? (last ? "Start again" : "Next") : "One moment"}</button>`
      : lost ? `<div class="tt-lost">Clicked somewhere else? Pick up where you were.</div><button class="tt-next on tt-redo">Restart this step</button>` : "";
    tip.innerHTML = `<div class="tt-text">${SCENES[at].text}</div>${next}<div class="tt-foot">${lost ? "<span></span>" : `<button class="tt-redo tt-link" title="Start this step over">Restart step</button>`}<span class="tt-nav"><button class="tt-prev" ${at === 0 ? "disabled" : ""} title="Previous step">←</button><span>${at + 1} / ${SCENES.length}</span><button class="tt-fwd" ${last ? "disabled" : ""} title="Next step">→</button></span></div>`;
  };
  function show(i, fresh = true) {
    at = i; step = 0; lastTarget = null; lost = false; lostSince = null; stray = false;
    if (fresh) { restore(); SCENES[at].go(); render(); }
    else if (SCENES[at].enter) { SCENES[at].enter(); render(); }
    caption();
    history.replaceState(null, "", "?present=" + (at + 1));
  }

  // Clicking the outlined thing moves to the next click
  document.addEventListener("click", (e) => {
    const t = SCENES[at].clicks[step]?.();
    if (t && t.contains(e.target)) { step++; lastTarget = null; stray = false; caption(); }
    else if (!tip.contains(e.target)) stray = true; // a click somewhere other than the outlined thing
  }, true);

  // Follow the next click as the page renders, scrolls and animates
  function place() {
    const t = hidden ? null : SCENES[at].clicks[step]?.() ?? (step >= SCENES[at].clicks.length ? tip : null);
    // No outline to follow for a while means a click went somewhere else: offer to restart the step
    if (!hidden && !t && stray && step < SCENES[at].clicks.length) { lostSince ??= performance.now(); lost = performance.now() - lostSince > 2500; }
    else { lostSince = null; lost = false; }
    if (isDone() !== shownDone || lost !== shownLost) caption();
    tip.style.display = hidden ? "none" : "block";
    if (tip.style.left && !tip.classList.contains("dragging")) { // keep a moved caption on screen if the window shrinks
      const w = tip.offsetWidth, h = tip.offsetHeight;
      tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, parseFloat(tip.style.left))) + "px";
      tip.style.top = Math.max(8, Math.min(innerHeight - h - 8, parseFloat(tip.style.top))) + "px";
    }
    if (t && t !== lastTarget && t !== tip) { t.scrollIntoView({ block: "nearest", behavior: "smooth" }); lastTarget = t; }
    if (!t) ring.style.display = "none";
    else {
      const r = t.getBoundingClientRect(), radius = parseFloat(getComputedStyle(t).borderRadius) || 8;
      Object.assign(ring.style, { display: "block", left: r.left - 4 + "px", top: r.top - 4 + "px", width: r.width + 8 + "px", height: r.height + 8 + "px", borderRadius: Math.min(radius + 4, (r.height + 8) / 2) + "px" });
    }
    requestAnimationFrame(place);
  }

  document.addEventListener("keydown", (e) => {
    if (e.target.matches?.("input, textarea")) return;
    const done = isDone();
    if (e.key === "ArrowRight" && at < SCENES.length - 1) { e.preventDefault(); show(at + 1, !done); }
    if (e.key === "ArrowLeft" && at > 0) { e.preventDefault(); show(at - 1); }
    if (e.key === "h" || e.key === "H") hidden = !hidden;
  });

  show(at);
  requestAnimationFrame(place);
})();
