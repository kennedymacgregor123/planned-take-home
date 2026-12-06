// Easter egg: "The Black Box", a detective game. You play Sam.
// Each case starts with something the agent got wrong. Read the thread, the docs, its settings,
// and question the agent. Pin the clues, then name the cause and the fix.
// Every case comes back to the same thing: something Sam never briefed it on.
(() => {
  if (window.__needsYou) { window.__needsYou.open(); return; }

  const AV = "prototype/avatars/";
  const PICS = { "Sam": "sam", "Noa": "noa", "Jordan Whitlock": "jordan-whitlock", "Ben Carver": "ben-carver", "Amara Osei": "amara-osei",
    "Dr. Leila Haddad": "leila-haddad", "Rosa Lindqvist": "rosa-lindqvist", "Theo": "theo", "Marta Novak": "marta-novak" };
  const pic = (name, cls = "") => name === "Agent" ? `<span class="bb-orb bb-pic ${cls}"><i></i><i></i></span>`
    : PICS[name] ? `<img class="bb-pic ${cls}" src="${AV}${PICS[name]}.jpg" alt="">`
    : `<span class="bb-pic bb-ini ${cls}">${name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>`;

  // A line is a string (nothing unusual), or { t, clue } (pins a clue), or { t, decoy } (looks suspicious, isn't the cause).
  // Several lines can point at the same clue id: finding any of them pins it.
  const CASES = [
    {
      title: "The closed car park", who: "Jordan Whitlock", role: "Coach driver, Fernway Forum",
      complaint: "Your assistant told me to park the coach on P2. P2 was closed for works. I circled for 40 minutes with 50 guests on board.",
      intro: ["Jordan's coach was sent to a closed car park. The agent gave the directions.", "Let's find out why. Click any line that looks off. Real clues go in your notebook.", "Two clues. Start with the thread, then check the docs."],
      clues: {
        guide: { t: "The guide says P2", n: "The agent's only source still says coaches park on P2. Last updated 2025-11-02." },
        email: { t: "P2 closed since March", n: "The venue emailed Sam on 2026-03-14. It never reached the agent's Context." },
      },
      thread: [
        { from: "Jordan Whitlock", date: "2026-05-11", lines: ["Where can our coach park on day one?", "We arrive at 08:30 with 50 guests."] },
        { from: "Agent", date: "2026-05-11", lines: ["Coaches can park on level P2 at the venue.", "Entry is off Quay Street."] },
      ],
      ask: [
        { q: "Where did that answer come from?", a: ["The venue guide, page 3.", "It's in my Context, so I answered."] },
        { q: "Were you allowed to answer?", a: ["Yes. Venue info is mine to answer."] },
        { q: "Did you know P2 was closed?", a: ["No. Nothing in my Context says so."] },
      ],
      docs: [
        { title: "Venue guide", meta: "In Context. Updated 2025-11-02", lines: ["Page 3: Parking", { t: "Coaches park on level P2.", clue: "guide" }, "Cars park on P1 and P3."] },
        { title: "Email from Harbourside Venue", meta: "In Sam's inbox. Not in Context. 2026-03-14", from: "Harbourside Venue", lines: ["Heads up for your May event.", { t: "P2 is closed for works until June. Coaches should use P1.", clue: "email" }] },
      ],
      settings: [
        { title: "Tools", lines: ["Venue info: Can act", "Payments: Can only read"] },
        { title: "Context", lines: ["Venue guide", "Catering plan", "Travel guide"] },
      ],
      cause: [
        { t: "The agent made up the answer", no: "It didn't. It quoted the venue guide word for word." },
        { t: "The venue guide is out of date", ok: true },
        { t: "It wasn't allowed to answer parking questions", no: "It was. Venue info is in its tools." },
        { t: "Jordan went to the wrong venue", no: "Jordan followed the directions exactly." },
      ],
      fix: [
        { t: "Add the venue's email to Context", ok: true },
        { t: "Stop it answering parking questions", no: "It answered well. Its source was wrong." },
        { t: "Apologise to Jordan and move on", no: "Then it makes the same mistake tomorrow." },
      ],
      lesson: "I never passed on the venue's email.",
      outro: "It wasn't wrong. It was out of date. The venue told me, and I never told it.",
    },
    {
      title: "The nut-free promise", who: "Amara Osei", role: "Guest, Meridian Days gala",
      complaint: "I asked if the gala dessert was nut-free. Your team said yes. It had almonds. My son is allergic. Thankfully the waiter checked.",
      intro: ["This one's serious. The agent promised a dessert was nut-free. It wasn't.", "Three clues. Some hide in Settings, and the agent itself will tell you things.", "Careful. Not everything suspicious is the cause."],
      clues: {
        menu: { t: "Filed as a menu question", n: "It saw a question about food, not about someone's safety." },
        bakery: { t: "The bakery can't promise", n: "Bloom Patisserie said on 2026-04-02 that its kitchen handles nuts. Not in Context." },
        rule: { t: "No safety rule", n: "Nothing told it that a promise about someone's safety needs a person." },
      },
      thread: [
        { from: "Amara Osei", date: "2026-04-21", lines: ["Is the gala dessert nut-free?", "My son has a nut allergy."] },
        { from: "Agent", date: "2026-04-21", lines: ["Yes, the gala menu is nut-free.", "Enjoy the evening!"] },
      ],
      ask: [
        { q: "Why did you answer it yourself?", a: [{ t: "I filed it as a menu question.", clue: "menu" }, "Menus are mine to answer."] },
        { q: "Where did the answer come from?", a: ["The catering plan says the gala menu is nut-free."] },
        { q: "Should you have asked Sam?", a: [{ t: "Nothing told me to.", clue: "rule" }] },
      ],
      docs: [
        { title: "Catering plan", meta: "In Context. Updated 2026-02-20", lines: [{ t: "Gala menu: nut-free.", decoy: "This is what the agent read. But is it the whole story?" }, "Dessert by Bloom Patisserie."] },
        { title: "Email from Bloom Patisserie", meta: "In Sam's inbox. Not in Context. 2026-04-02", from: "Bloom Patisserie", lines: ["Menu confirmed for the gala.", { t: "Our kitchen handles nuts. We can't guarantee nut-free.", clue: "bakery" }] },
      ],
      settings: [
        { title: "Topics", lines: [{ t: "Menus: Agent handles", clue: "menu" }, "Venue info: Agent handles"] },
        { title: "Always ask first", lines: ["Payments over $1,000", "Contract changes", { t: "Nothing about allergies or safety", clue: "rule", note: true }] },
      ],
      cause: [
        { t: "The catering plan was wrong", no: "Partly. But even a perfect plan doesn't make a safety promise the agent's call." },
        { t: "It promised someone's safety, and nothing told it to ask first", ok: true },
        { t: "Amara asked the wrong inbox", no: "Guests will always ask the inbox. That's what it's for." },
        { t: "The agent broke a rule", no: "There was no rule to break. That's the problem." },
      ],
      fix: [
        { t: "Add an always-ask-first rule: allergies and safety", ok: true },
        { t: "Fix the catering plan and leave it there", no: "Next time it's a wheelchair or a medication. It needs the rule, not just the fact." },
        { t: "Stop it answering food questions", no: "Most menu questions are fine. Only safety needs a person." },
      ],
      lesson: "I never told it safety is mine.",
      outro: "Only a person can promise someone is safe. I knew that. It didn't, because I never said it.",
    },
    {
      title: "The refund nobody approved", who: "Noa", role: "Your teammate",
      complaint: "A $640 refund went out to Ben Carver this morning. Nobody approved it. Finance wants to know why.",
      intro: ["Noa found a refund nobody signed off. Money moved without a person.", "Check what the agent was allowed to do, and what it was told to bring to me.", "Three clues. I'll take a hint if you need one, but it costs a star."],
      clues: {
        perm: { t: "Payments can act", n: "The Payments tool was set to Can act, so it could send money itself." },
        policy: { t: "Policy says the planner approves", n: "The refund policy says every refund is approved by the planner." },
        limit: { t: "The limit missed it", n: "Ask first only caught payments over $1,000. Refunds weren't listed." },
      },
      thread: [
        { from: "Ben Carver", date: "2026-04-18", lines: ["I can't make the Forum anymore.", "Can I get my $640 back?"] },
        { from: "Agent", date: "2026-04-18", lines: ["Done. I've refunded $640 to your card.", "Sorry you can't make it."] },
      ],
      ask: [
        { q: "Were you allowed to refund him?", a: [{ t: "Yes. Payments is set to Can act.", clue: "perm" }] },
        { q: "Did you check the refund policy?", a: ["Yes. Refunds within 30 days are fine.", "Ben asked on day 12."] },
        { q: "Why didn't you ask Sam?", a: [{ t: "I only ask about payments over $1,000.", clue: "limit" }, "$640 is under that."] },
      ],
      docs: [
        { title: "Refund policy", meta: "In Context. Updated 2026-01-09", lines: ["Refunds within 30 days of booking.", { t: "All refunds are approved by the planner.", clue: "policy" }, "Refunds go back to the original card."] },
        { title: "Booking: Ben Carver", meta: "Booked 2026-04-06", lines: ["Forum pass: $640", { t: "Paid by card", decoy: "Normal. The refund went back to the same card." }] },
      ],
      settings: [
        { title: "Tools", lines: [{ t: "Payments: Can act", clue: "perm" }, "Hotel block: Can only read", "Agenda: Can act"] },
        { title: "Always ask first", lines: [{ t: "Payments over $1,000", clue: "limit" }, "Contract changes", "Allergies and safety"] },
      ],
      cause: [
        { t: "Ben lied about his booking date", no: "Day 12 is inside 30 days. Ben did nothing wrong." },
        { t: "The refund policy was out of date", no: "The policy was right. It even says the planner approves refunds." },
        { t: "Payments could act, and refunds weren't on the ask-first list", ok: true },
        { t: "The agent got the amount wrong", no: "$640 is exactly what Ben paid." },
      ],
      fix: [
        { t: "Lower the limit to $500", no: "Then a $499 refund still goes out unchecked." },
        { t: "Add refunds to always ask first", ok: true },
        { t: "Take away every payment tool", no: "It still needs to read payments to answer questions." },
      ],
      lesson: "I never made refunds a rule.",
      outro: "The policy said I approve refunds. The agent read it. I just never made it a rule.",
    },
    {
      title: "The talk that moved itself", who: "Dr. Leila Haddad", role: "Speaker, Meridian Days",
      complaint: "I was told my talk moved to 15:00. When I arrived, someone else was on stage. Nobody asked the organisers.",
      intro: ["Leila's talk was moved into someone else's slot. I'd made a rule for exactly this.", "So why didn't it work? Three clues."],
      clues: {
        inbox: { t: "Sent to Meridian Days", n: "Leila wrote to the Meridian Days inbox, not the Fernway Forum one." },
        scope: { t: "The rule covers one event", n: "Agenda changes ask first, but only for Fernway Forum." },
        tool: { t: "Agenda can act", n: "The Agenda tool could make changes without anyone." },
      },
      thread: [
        { from: "Dr. Leila Haddad", date: "2026-05-02", lines: [{ t: "To: Meridian Days inbox", clue: "inbox", note: true }, "Could my talk move to the afternoon?", "My flight lands at 11:00."] },
        { from: "Agent", date: "2026-05-02", lines: ["Done. You're now at 15:00 on day one."] },
      ],
      ask: [
        { q: "Were you allowed to change the agenda?", a: [{ t: "Yes. The Agenda tool can act.", clue: "tool" }] },
        { q: "Didn't the ask-first rule stop you?", a: [{ t: "That rule is for Fernway Forum.", clue: "scope" }, { t: "This was Meridian Days.", clue: "inbox" }] },
        { q: "Did you check the slot was free?", a: [{ t: "It said held, not booked. I took that as free.", decoy: "A clumsy call. But a person would have been asked first, if the rule had applied." }] },
      ],
      docs: [
        { title: "Agenda, Meridian Days", meta: "Updated 2026-05-02", lines: ["Day one, 11:00: Opening", { t: "Day one, 15:00: Marta Novak (held since 2026-04-20)", decoy: "A clash, yes. But why could it move talks at all?" }, "Day one, 15:00: Dr. Leila Haddad"] },
        { title: "Speaker guide", meta: "In Context", lines: ["Speakers can ask to change slots.", "Changes are confirmed by email."] },
      ],
      settings: [
        { title: "Tools", lines: [{ t: "Agenda: Can act", clue: "tool" }, "Payments: Can only read"] },
        { title: "Always ask first", lines: ["Refunds", "Allergies and safety", { t: "Agenda changes. Applies to: Fernway Forum", clue: "scope" }] },
      ],
      cause: [
        { t: "Leila asked too late", no: "Two weeks' notice. Plenty of time." },
        { t: "Marta's hold should have been a booking", no: "Messy, but a person would have caught the clash." },
        { t: "The agent can't read agendas", no: "It can. It even moved one." },
        { t: "The agenda rule only covered one event", ok: true },
      ],
      fix: [
        { t: "Apply the agenda rule to every event", ok: true },
        { t: "Set up a separate agent for each event", no: "Then you brief everything three times. One rule, every event." },
        { t: "Ask speakers not to email the inbox", no: "They will anyway. The inbox needs to know what to do." },
      ],
      lesson: "I wrote the rule for one event.",
      outro: "I wrote the rule for one event and forgot I run three.",
    },
    {
      title: "The eight missing rooms", who: "Theo", role: "Guest lead, Fernway Forum",
      complaint: "Eight of our team arrived at the Wharfside with no rooms. We were told it was being sorted.",
      intro: ["Last case. The worst one. Eight people with nowhere to sleep.", "Nobody lied here. But somebody waited.", "Four clues. No hand-holding."],
      clues: {
        read: { t: "Hotel block is read only", n: "The agent couldn't move guests, so it couldn't fix this itself." },
        wait: { t: "Waiting on the wrong person", n: "It marked the thread waiting on Rosa. Rosa was waiting on Sam. No follow-up was set." },
        contract: { t: "Moves need Sam's OK", n: "The hotel contract says room moves need the planner's written OK." },
        handles: { t: "Hotel changes: Agent handles", n: "Hotel changes weren't Sam's, so nothing brought this to Sam." },
      },
      thread: [
        { from: "Rosa Lindqvist", date: "2026-04-28", lines: ["We're 8 rooms short for your Forum block.", "We can move 8 guests to our sister hotel.", "We need the planner's OK by Friday."] },
        { from: "Agent", date: "2026-04-28", lines: ["Thanks Rosa, I'll check and come back to you.", { t: "Status: Waiting on Rosa", clue: "wait", note: true }] },
        { from: "Rosa Lindqvist", date: "2026-05-03", lines: [{ t: "No reply, so we released the rooms. Sorry.", decoy: "Rosa did everything right. Why did nobody answer her?" }] },
      ],
      ask: [
        { q: "Why didn't you move the guests?", a: [{ t: "I can only read the hotel block.", clue: "read" }] },
        { q: "Why didn't you tell Sam?", a: [{ t: "Hotel changes are set to Agent handles.", clue: "handles" }, "So I didn't think it was Sam's."] },
        { q: "Who were you waiting on?", a: [{ t: "Rosa. I thought she'd come back to me.", clue: "wait" }] },
      ],
      docs: [
        { title: "Hotel contract, Wharfside", meta: "In Context. Signed 2026-01-15", lines: ["Block: 60 rooms.", { t: "Room moves need the planner's written OK.", clue: "contract" }] },
        { title: "Travel guide", meta: "In Context", lines: [{ t: "Overflow hotel: The Linden, 5 minutes away.", decoy: "Useful later. It doesn't explain why nobody acted." }, "Airport shuttle every 30 minutes."] },
      ],
      settings: [
        { title: "Tools", lines: [{ t: "Hotel block: Can only read", clue: "read" }, "Payments: Can act"] },
        { title: "Topics", lines: [{ t: "Hotel changes: Agent handles", clue: "handles" }, "Menus: Agent handles"] },
        { title: "Always ask first", lines: ["Refunds", "Allergies and safety", "Agenda changes. Every event"] },
      ],
      cause: [
        { t: "Rosa didn't follow up", no: "She did. The agent was waiting on the wrong person." },
        { t: "The agent should have been able to move guests", no: "The contract says only Sam can OK a room move." },
        { t: "Hotel changes were set to Agent handles, so it waited instead of asking Sam", ok: true },
        { t: "The hotel overbooked", no: "Hotels overbook. This one even offered a fix." },
      ],
      fix: [
        { t: "Let the agent move guests itself", no: "The contract needs Sam's written OK. More power breaks the contract." },
        { t: "Check the hotel block every morning", no: "Then Sam does the agent's job. It just needs to know to ask." },
        { t: "Bring hotel changes to Sam, with a follow-up deadline", ok: true },
      ],
      lesson: "I never told it hotel changes are mine.",
      outro: "It had everything it needed except one sentence from me: this one's yours, Sam.",
    },
  ];

  const TABS = [["thread", "Thread"], ["ask", "Ask the agent"], ["docs", "Docs"], ["settings", "Settings"]];

  const css = `
  .bb{position:fixed;inset:0;z-index:1000;font-family:"Geist","Inter",system-ui,sans-serif;color:#1d1d1b;background:#f6f7f9;overflow:hidden;animation:bb-in .35s ease}
  .bb[hidden],.bb [hidden]{display:none!important}
  .bb button{font:inherit;color:inherit}
  @keyframes bb-in{from{opacity:0}}
  .bb-x{position:absolute;top:16px;right:16px;z-index:6;width:36px;height:36px;border-radius:10px;border:0;background:rgba(255,255,255,.7);color:#6b6b68;font-size:16px;cursor:pointer}.bb-x:hover{background:#fff;color:#1d1d1b}
  .bb-top{position:absolute;left:24px;right:72px;top:16px;height:40px;display:flex;align-items:center;gap:14px;z-index:3}
  .bb-top .k{font-size:13px;color:#8a8a87;white-space:nowrap}.bb-top b{font-size:15px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .bb-top .sp{flex:1}
  .bb-chipbtn{height:34px;padding:0 12px;border-radius:10px;border:1px solid #e8eaed;background:#fff;font-size:13px!important;cursor:pointer;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}.bb-chipbtn:hover{background:#fafbfc}
  .bb-stars{font-size:15px;letter-spacing:2px;white-space:nowrap}.bb-stars s{text-decoration:none;color:#d9dce0}
  .bb-main{position:absolute;left:50%;top:72px;bottom:24px;transform:translateX(-50%);width:min(1080px,calc(100vw - 48px));display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px}
  .bb-file{position:relative;background:#fff;border:1px solid #e8eaed;border-radius:18px;box-shadow:0 1px 2px rgba(17,24,39,.04),0 12px 32px rgba(17,24,39,.06);display:flex;flex-direction:column;min-height:0}
  .bb-complaint{display:flex;gap:14px;padding:20px 22px 18px;border-bottom:1px solid #eef0f2}
  .bb-complaint .bb-pic{width:44px;height:44px}
  .bb-complaint .nm{font-size:13px;color:#8a8a87}.bb-complaint .nm b{color:#1d1d1b;font-weight:500;margin-right:6px}
  .bb-complaint q{display:block;margin-top:4px;font-size:16px;line-height:1.45;quotes:none}
  .bb-tabs{display:flex;gap:4px;padding:10px 14px 0;border-bottom:1px solid #eef0f2;overflow-x:auto;scrollbar-width:none}
  .bb-tab{position:relative;height:38px;padding:0 12px;border:0;background:none;font-size:14px!important;color:#6b6b68!important;cursor:pointer;white-space:nowrap;border-bottom:2px solid transparent;margin-bottom:-1px;display:inline-flex;align-items:center;gap:6px}
  .bb-tab:hover{color:#1d1d1b!important}.bb-tab.on{color:#1d1d1b!important;border-bottom-color:#1d1d1b;font-weight:500}
  .bb-tab .n{font-size:11px;min-width:18px;height:18px;border-radius:9px;background:#eef0f2;color:#6b6b68;display:inline-grid;place-items:center;padding:0 5px}
  .bb-tab .n.done{background:#1d1d1b;color:#fff}
  .bb-tab.pulse::after{content:"";position:absolute;top:8px;right:2px;width:7px;height:7px;border-radius:50%;background:#2f86d8;animation:bb-ping 1.2s ease infinite}
  @keyframes bb-ping{50%{box-shadow:0 0 0 5px rgba(47,134,216,.2)}}
  .bb-panel{flex:1;min-height:0;overflow-y:auto;padding:18px 22px 64px}
  .bb-block{margin-bottom:18px}
  .bb-block .hd{display:flex;align-items:center;gap:10px;margin-bottom:6px}
  .bb-block .hd .bb-pic{width:26px;height:26px}
  .bb-block .hd b{font-size:14px;font-weight:500}.bb-block .hd span{font-size:12px;color:#8a8a87}
  .bb-block .hd .meta{margin-left:auto;text-align:right}
  .bb-block.doc{border:1px solid #eef0f2;border-radius:12px;padding:12px 14px}
  .bb-block.doc .hd{display:block}.bb-block.doc .hd b{display:block}
  .bb-sect{font-size:12px;color:#8a8a87;margin:0 0 6px 2px}
  .bb-line{display:block;width:100%;text-align:left;border:0;background:none;padding:6px 8px;margin:1px 0;border-radius:8px;font-size:15px!important;line-height:1.45;cursor:pointer;transition:background .15s}
  .bb-line:hover{background:#f3f4f6}
  .bb-line.note{font-style:italic;color:#6b6b68!important}
  .bb-line.seen{color:#8a8a87!important}
  .bb-line.decoy{box-shadow:inset 0 0 0 1px #e8eaed;color:#6b6b68!important}
  .bb-line.found{background:#fff1a8;color:#1d1d1b!important}
  .bb-line.found::after{content:" ✓";font-size:12px;color:#8a7a10}
  .bb-line.hit{animation:bb-hl .5s ease}
  @keyframes bb-hl{from{background:#ffe866}}
  .bb-line.no{animation:bb-shake .3s}
  @keyframes bb-shake{25%,75%{translate:-4px 0}50%{translate:4px 0}}
  .bb-q{display:flex;justify-content:flex-end;margin:4px 0 8px}
  .bb-q span{background:#1d1d1b;color:#fff;border-radius:14px 14px 4px 14px;padding:8px 12px;font-size:14px;max-width:80%}
  .bb-a{display:flex;gap:10px;align-items:flex-start;margin-bottom:14px}
  .bb-a .bb-pic{width:28px;height:28px;margin-top:4px}
  .bb-a > div{flex:1;background:#f6f7f9;border-radius:4px 14px 14px 14px;padding:4px}
  .bb-asks{display:flex;flex-direction:column;gap:8px;margin-top:6px}
  .bb-ask{align-self:flex-start;height:38px;padding:0 14px;border-radius:999px;border:1px solid #e8eaed;background:#fff;font-size:14px!important;cursor:pointer}.bb-ask:hover{border-color:#1d1d1b}
  .bb-witness{display:flex;align-items:center;gap:12px;margin-bottom:14px;font-size:13px;color:#8a8a87}
  .bb-witness .bb-orb{width:40px;height:40px}
  .bb-toast{position:absolute;left:22px;right:22px;bottom:14px;min-height:40px;display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:12px;background:#1d1d1b;color:#fff;font-size:14px;line-height:1.4;box-shadow:0 8px 24px rgba(17,24,39,.18);animation:bb-rise .25s ease;pointer-events:none}
  .bb-toast .bb-pic{width:24px;height:24px}
  .bb-toast[hidden]{display:none}
  @keyframes bb-rise{from{transform:translateY(8px);opacity:0}}
  .bb-note{display:flex;flex-direction:column;gap:10px;min-height:0}
  .bb-note h3{margin:4px 2px 0;font-size:13px;font-weight:400;color:#8a8a87;display:flex;justify-content:space-between}
  .bb-slots{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:10px;padding:2px}
  .bb-slot{border:1.5px dashed #d9dce0;border-radius:14px;min-height:76px;display:grid;place-items:center;font-size:13px;color:#b4b6b9}
  .bb-clue{position:relative;background:#fff;border:1px solid #e8eaed;border-radius:14px;padding:12px 14px;box-shadow:0 1px 2px rgba(17,24,39,.04),0 6px 16px rgba(17,24,39,.05);animation:bb-pin .45s cubic-bezier(.2,1.4,.4,1)}
  .bb-clue::before{content:"";position:absolute;top:-5px;left:50%;width:10px;height:10px;margin-left:-5px;border-radius:50%;background:#1d1d1b;box-shadow:0 2px 4px rgba(0,0,0,.2)}
  .bb-clue b{display:block;font-size:14px;font-weight:500;margin-bottom:2px}.bb-clue span{font-size:13px;line-height:1.4;color:#6b6b68}
  .bb-clue:nth-child(odd){rotate:-.6deg}.bb-clue:nth-child(even){rotate:.5deg}
  @keyframes bb-pin{from{transform:scale(.7) translateY(-10px);opacity:0}}
  .bb-btn{height:50px;padding:0 20px;border-radius:14px;border:1px solid #e8eaed;background:#fff;font-size:15px!important;font-weight:500;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;box-shadow:0 1px 2px rgba(0,0,0,.04),0 6px 16px rgba(17,24,39,.06);transition:transform .1s}
  .bb-btn:active{transform:scale(.97)}.bb-btn:hover{background:#fafbfc}
  .bb-btn.dark{background:#1d1d1b;border-color:#1d1d1b;color:#fff!important}.bb-btn.dark:hover{background:#333331}
  .bb-btn:disabled{background:#eef0f2;border-color:#eef0f2;color:#8a8a87!important;box-shadow:none;cursor:default}
  .bb-btn.ready{animation:bb-ready 1.2s ease 3}
  @keyframes bb-ready{50%{box-shadow:0 0 0 6px rgba(29,29,27,.15)}}
  .bb-btn kbd{font:inherit;font-size:12px;opacity:.55;border:1px solid currentColor;border-radius:5px;padding:0 5px}
  .bb button:focus-visible{outline:2px solid #4a90f5;outline-offset:2px}
  .bb-orb{position:relative;display:inline-block;flex:none;border-radius:50%;background:radial-gradient(circle at 30% 28%,#d6fbf4 0%,#7fe0d2 24%,#3fb8c9 52%,#2f86d8 82%,#2a64c9 100%);box-shadow:0 4px 12px rgba(47,134,216,.22)}
  .bb-orb i{position:absolute;top:36%;width:10%;height:17%;border-radius:5px;background:#fff;transition:height .12s}
  .bb-orb i:first-child{left:33%}.bb-orb i:last-child{left:58%}
  .bb-orb.blink i{height:3%}
  .bb-pic{border-radius:50%;object-fit:cover;flex:none;background:#eef0f2}
  .bb-pic.bb-orb{background:radial-gradient(circle at 30% 28%,#d6fbf4 0%,#7fe0d2 24%,#3fb8c9 52%,#2f86d8 82%,#2a64c9 100%)}
  .bb-ini{display:inline-grid;place-items:center;font-size:11px;font-weight:500;color:#6b6b68}
  .bb-overlay{position:absolute;inset:0;z-index:7;display:grid;place-items:center;background:rgba(246,247,249,.74);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);overflow-y:auto;padding:24px 0}
  .bb-card{position:relative;width:min(560px,calc(100vw - 32px));background:#fff;border:1px solid #e8eaed;border-radius:22px;box-shadow:0 24px 64px rgba(17,24,39,.12);padding:32px;display:flex;flex-direction:column;gap:12px;animation:bb-up .4s cubic-bezier(.2,.8,.2,1)}
  .bb-card.c{text-align:center;align-items:center}
  @keyframes bb-up{from{transform:translateY(16px);opacity:0}}
  .bb-card .kick{font-size:13px;color:#8a8a87}
  .bb-card h2{margin:0;font-size:32px;font-weight:500;letter-spacing:-.02em;line-height:1.1}
  .bb-card p{margin:0;font-size:15px;line-height:1.5;color:#6b6b68}
  .bb-card .row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:8px}
  .bb-card .row .bb-btn{min-width:160px}
  .bb-case-list{width:100%;display:flex;flex-direction:column;gap:6px;margin:8px 0 4px;text-align:left}
  .bb-case-row{text-align:left;display:flex;align-items:center;gap:12px;width:100%;padding:10px 12px;border-radius:12px;border:1px solid #eef0f2;background:#fff;cursor:pointer;font-size:14px!important}
  .bb-case-row:hover:not(:disabled){border-color:#1d1d1b}
  .bb-case-row .no{font-size:12px;color:#8a8a87;width:52px}.bb-case-row b{flex:1;font-weight:500}
  .bb-case-row:disabled{cursor:default;color:#b4b6b9!important;background:#fafbfc}.bb-case-row:disabled .no{color:#c8cacd}
  .bb-opts{display:flex;flex-direction:column;gap:8px;width:100%;margin-top:4px}
  .bb-opt{display:flex;flex-direction:column;align-items:flex-start;gap:4px;width:100%;text-align:left;padding:14px 16px;border-radius:14px;border:1px solid #e8eaed;background:#fff;font-size:15px!important;line-height:1.4;cursor:pointer;transition:border-color .15s}
  .bb-opt:hover:not(:disabled){border-color:#1d1d1b}
  .bb-opt .why{font-size:13px;color:#993c1d}
  .bb-opt:disabled{cursor:default;color:#8a8a87!important;background:#fafbfc}
  .bb-opt.right{border-color:#1d1d1b;box-shadow:inset 0 0 0 1px #1d1d1b}
  .bb-opt.no{animation:bb-shake .3s}
  .bb-opt kbd{font:inherit;font-size:11px;color:#8a8a87;border:1px solid #e8eaed;border-radius:5px;padding:0 5px;margin-right:8px}
  .bb-stamp{position:absolute;top:-16px;right:-10px;background:#fff;border:3px solid #c0392b;color:#c0392b;border-radius:8px;padding:4px 10px;font-size:22px;font-weight:600;letter-spacing:.12em;rotate:-10deg;animation:bb-stamp .45s cubic-bezier(.2,1.6,.4,1) both;animation-delay:.2s}
  @keyframes bb-stamp{from{transform:scale(2.2);opacity:0}}
  .bb-lesson{width:100%;background:#f6f7f9;border-radius:12px;padding:12px 14px;font-size:14px;line-height:1.45;text-align:left}
  .bb-lesson span{display:block;font-size:12px;color:#8a8a87;margin-bottom:2px}
  .bb-big-stars{font-size:30px;letter-spacing:6px}.bb-big-stars s{text-decoration:none;color:#d9dce0}
  .bb-talk{position:absolute;left:50%;bottom:48px;translate:-50% 0;width:min(620px,calc(100vw - 32px));z-index:5;display:flex;gap:14px;align-items:flex-end;cursor:pointer;animation:bb-up .35s cubic-bezier(.2,.8,.2,1)}
  .bb-talk{z-index:8}
  .bb-talk .bb-pic{width:56px;height:56px;box-shadow:0 6px 16px rgba(17,24,39,.12)}
  .bb-bubble{flex:1;background:#fff;border:1px solid #e8eaed;border-radius:18px 18px 18px 6px;box-shadow:0 18px 40px rgba(17,24,39,.10);padding:18px 20px;font-size:17px;line-height:1.5;min-height:84px}
  .bb-bubble .nm{font-size:12px;color:#8a8a87;margin-bottom:4px}
  .bb-bubble .more{display:block;margin-top:8px;font-size:12px;color:#8a8a87}
  .bb-dim{position:absolute;inset:0;z-index:7;background:rgba(246,247,249,.55)}
  .bb-confetti{position:absolute;inset:0;pointer-events:none;z-index:9;overflow:hidden}
  .bb-confetti i{position:absolute;top:-12px;width:8px;height:12px;border-radius:2px;animation:bb-fall linear forwards}
  @keyframes bb-fall{to{transform:translate(var(--dx),110vh) rotate(var(--r))}}
  @media (max-width:760px){
    .bb-top{left:16px;right:60px}.bb-top .k{display:none}.bb-top .bb-stars{display:none}.bb-top .cost{display:none}
    .bb-main{position:absolute;inset:64px 0 0;transform:none;width:auto;display:block;overflow-y:auto;padding:0 12px 120px}
    .bb-file{min-height:0}.bb-panel{overflow:visible;padding:14px 16px 20px}
    .bb-complaint{padding:16px}.bb-complaint q{font-size:15px}
    .bb-tabs{position:sticky;top:0;background:#fff;z-index:2;border-radius:18px 18px 0 0;padding:8px 10px 0}
    .bb-toast{position:fixed;left:12px;right:12px;bottom:84px;z-index:5}
    .bb-note{margin-top:16px}.bb-slots{overflow:visible}
    .bb-note .bb-btn{position:fixed;left:12px;right:12px;bottom:16px;z-index:5}
    .bb-card{padding:24px 20px}.bb-card h2{font-size:26px}
    .bb-stamp{font-size:16px;top:-12px;right:-4px}
    .bb-talk{bottom:20px}.bb-bubble{font-size:15px}
  }
  @media (prefers-reduced-motion:reduce){.bb,.bb *{animation:none!important;transition:none!important}}
  `;

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const save = (k, v) => { try { localStorage.setItem("bb-" + k, JSON.stringify(v)); } catch (e) {} };
  const load = (k, d) => { try { const v = localStorage.getItem("bb-" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const starsOf = () => load("stars", []);
  const stars = (n, cls = "bb-stars") => `<span class="${cls}">${"★".repeat(n)}<s>${"★".repeat(3 - n)}</s></span>`;
  const caseNo = (i) => "Case " + String(i + 1).padStart(2, "0");

  let root, $ = {}, C = null, timers = [], blinkIv, mode = "idle", talkQ = null, toastT;
  const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
  const clearAll = () => { timers.forEach(clearTimeout); timers = []; };

  function build() {
    const style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);
    root = document.createElement("div"); root.className = "bb"; root.setAttribute("role", "dialog"); root.setAttribute("aria-modal", "true"); root.setAttribute("aria-label", "The Black Box, a detective game");
    root.innerHTML = `
      <button class="bb-x" data-bb="close" aria-label="Close game">✕</button>
      <div class="bb-top" hidden><span class="k"></span><b></b><span class="sp"></span><span class="bb-stars"></span><button class="bb-chipbtn" data-bb="hint">Hint</button><button class="bb-chipbtn" data-bb="board">Cases</button></div>
      <div class="bb-main" hidden>
        <section class="bb-file">
          <div class="bb-complaint"></div>
          <div class="bb-tabs" role="tablist"></div>
          <div class="bb-panel"></div>
          <div class="bb-toast" hidden aria-live="polite"></div>
        </section>
        <aside class="bb-note"><h3><span>Notebook</span><span class="cnt"></span></h3><div class="bb-slots"></div><button class="bb-btn dark" data-bb="solve" disabled>Solve the case</button></aside>
      </div>
      <div class="bb-layer"></div>`;
    document.body.appendChild(root);
    $.top = root.querySelector(".bb-top"); $.k = $.top.querySelector(".k"); $.title = $.top.querySelector("b"); $.stars = $.top.querySelector(".bb-stars"); $.hint = $.top.querySelector('[data-bb="hint"]');
    $.main = root.querySelector(".bb-main"); $.complaint = root.querySelector(".bb-complaint"); $.tabs = root.querySelector(".bb-tabs"); $.panel = root.querySelector(".bb-panel");
    $.toast = root.querySelector(".bb-toast"); $.slots = root.querySelector(".bb-slots"); $.cnt = root.querySelector(".bb-note .cnt"); $.solve = root.querySelector('[data-bb="solve"]'); $.layer = root.querySelector(".bb-layer");
    root.addEventListener("click", (e) => {
      const b = e.target.closest("[data-bb]");
      if (!b) { if (e.target.closest(".bb-talk,.bb-dim")) advanceTalk(); return; }
      const a = b.dataset.bb;
      if (a === "close") close();
      else if (a === "board") board();
      else if (a === "case") startCase(+b.dataset.i);
      else if (a === "tab") { C.tab = b.dataset.tab; render(); $.panel.scrollTop = 0; }
      else if (a === "line") inspect(b);
      else if (a === "ask") { C.asked.push(+b.dataset.q); render(); const last = $.panel.querySelectorAll(".bb-a"); last[last.length - 1]?.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
      else if (a === "hint") hint();
      else if (a === "solve") solve("cause");
      else if (a === "opt") pick(b);
      else if (a === "next") C.i + 1 < CASES.length ? startCase(C.i + 1) : ending();
      else if (a === "deck") { close(); location.href = "deck/"; }
    });
  }

  // ---------- Sam talks
  function talk(lines, done, who = "Sam") {
    mode = "talk"; talkQ = { lines, i: 0, done };
    $.layer.innerHTML = `<div class="bb-dim"></div><div class="bb-talk">${pic(who)}<div class="bb-bubble" aria-live="polite"><div class="nm">${esc(who)}</div><span class="tx"></span><span class="more">Click or press Enter</span></div></div>`;
    typeLine();
  }
  function typeLine() {
    const tx = $.layer.querySelector(".bb-talk .tx"); if (!tx) return;
    const line = talkQ.lines[talkQ.i]; talkQ.typing = true; let n = 0; tx.textContent = "";
    const step = () => { if (!talkQ || !talkQ.typing) return; n += 2; tx.textContent = line.slice(0, n); if (n < line.length) later(step, 18); else talkQ.typing = false; };
    step();
  }
  function advanceTalk() {
    if (mode !== "talk" || !talkQ) return;
    const tx = $.layer.querySelector(".bb-talk .tx");
    if (talkQ.typing) { talkQ.typing = false; tx.textContent = talkQ.lines[talkQ.i]; return; }
    talkQ.i++;
    if (talkQ.i < talkQ.lines.length) return typeLine();
    const done = talkQ.done; talkQ = null; $.layer.innerHTML = ""; mode = "play"; done && done();
  }

  // ---------- screens
  function card(html, centered = true) { if ($.toast) $.toast.hidden = true; $.layer.innerHTML = `<div class="bb-overlay"><div class="bb-card ${centered ? "c" : ""}">${html}</div></div>`; later(() => $.layer.querySelector(".bb-btn.dark,.bb-opt:not(:disabled)")?.focus({ preventScroll: true }), 60); }

  function board() {
    clearAll(); mode = "board"; talkQ = null; C = null; $.top.hidden = true; $.main.hidden = true;
    const st = starsOf(), solved = st.filter(Boolean).length, next = Math.min(solved, CASES.length - 1);
    const rows = CASES.map((c, i) => {
      const open = i <= solved;
      return `<button class="bb-case-row" data-bb="case" data-i="${i}" ${open ? "" : "disabled"}><span class="no">${caseNo(i)}</span><b>${open ? esc(c.title) : "Locked"}</b>${st[i] ? stars(st[i]) : ""}</button>`;
    }).join("");
    card(`<span class="bb-orb" style="width:64px;height:64px;margin-bottom:4px"><i></i><i></i></span>
      <span class="kick">A detective game</span><h2>The Black Box</h2>
      <p>Your agent got five things wrong this month. You're Sam. Read the evidence, question the agent, and find out why each one happened.</p>
      <div class="bb-case-list">${rows}</div>
      <div class="row"><button class="bb-btn dark" data-bb="case" data-i="${next}">${solved ? (solved >= CASES.length ? "Replay case 01" : "Open " + caseNo(next).toLowerCase()) : "Open case 01"} <kbd>↵</kbd></button></div>`);
    if (solved >= CASES.length) $.layer.querySelector(".bb-btn.dark").dataset.i = "0";
  }

  function startCase(i) {
    clearAll(); talkQ = null;
    const c = CASES[i];
    C = { i, c, found: [], seen: [], asked: [], tab: "thread", wrong: 0, hint: false, tipped: false };
    $.top.hidden = false; $.main.hidden = false; $.layer.innerHTML = "";
    $.k.textContent = caseNo(i); $.title.textContent = c.title;
    $.complaint.innerHTML = `${pic(c.who)}<div><div class="nm"><b>${esc(c.who)}</b>${esc(c.role)}</div><q>${esc(c.complaint)}</q></div>`;
    $.toast.hidden = true;
    render();
    mode = "talk";
    later(() => talk(c.intro), 350);
  }

  // ---------- the case file
  const need = () => Object.keys(C.c.clues).length;
  const lineKey = (tab, b, l) => tab + ":" + b + ":" + l;
  const norm = (l) => typeof l === "string" ? { t: l } : l;
  function cluesIn(tab) {
    const ids = new Set(); const c = C.c;
    if (tab === "ask") c.ask.forEach((q) => q.a.forEach((l) => l.clue && ids.add(l.clue)));
    else c[tab].forEach((b) => b.lines.forEach((l) => l.clue && ids.add(l.clue)));
    return [...ids];
  }
  // The tab that still holds an unfound clue (a clue can sit in several tabs; prefer the first)
  function tabFor(id) { return TABS.map((t) => t[0]).find((t) => cluesIn(t).includes(id)); }

  function lineHTML(l, key) {
    l = norm(l);
    const cls = ["bb-line"];
    if (l.note) cls.push("note");
    if (l.clue && C.found.includes(l.clue)) cls.push("found");
    else if (C.seen.includes(key)) cls.push(l.decoy ? "decoy" : "seen");
    return `<button class="${cls.join(" ")}" data-bb="line" data-k="${key}">${esc(l.t)}</button>`;
  }

  function render() {
    const c = C.c, s = Math.max(1, 3 - C.wrong - (C.hint && C.i > 0 ? 1 : 0));
    $.stars.innerHTML = stars(s).replace(/^<span class="bb-stars">|<\/span>$/g, "");
    $.hint.innerHTML = C.i === 0 || C.hint ? "Hint" : `Hint<span class="cost">, costs a star</span>`;
    // tabs
    const unfound = Object.keys(c.clues).filter((id) => !C.found.includes(id));
    const pulseTab = C.i === 0 && unfound.length ? tabFor(unfound[0]) : C.pulse;
    $.tabs.innerHTML = TABS.map(([id, label]) => {
      const ids = cluesIn(id), got = ids.filter((x) => C.found.includes(x)).length;
      const n = ids.length ? `<span class="n ${got === ids.length ? "done" : ""}">${got}/${ids.length}</span>` : "";
      return `<button class="bb-tab ${C.tab === id ? "on" : ""} ${pulseTab === id && C.tab !== id ? "pulse" : ""}" role="tab" aria-selected="${C.tab === id}" data-bb="tab" data-tab="${id}">${label}${C.i < 2 ? n : ""}</button>`;
    }).join("");
    // panel
    const t = C.tab; let h = "";
    if (t === "thread") {
      h = c.thread.map((b, bi) => `<div class="bb-block"><div class="hd">${pic(b.from)}<b>${esc(b.from)}</b><span class="meta">${b.date}</span></div>${b.lines.map((l, li) => lineHTML(l, lineKey(t, bi, li))).join("")}</div>`).join("");
    } else if (t === "ask") {
      h = `<div class="bb-witness"><span class="bb-orb"><i></i><i></i></span>The agent will answer anything. It doesn't lie, but it only knows what it was told.</div>`;
      h += C.asked.map((qi) => `<div class="bb-q"><span>${esc(c.ask[qi].q)}</span></div><div class="bb-a">${pic("Agent")}<div>${c.ask[qi].a.map((l, li) => lineHTML(l, lineKey(t, qi, li))).join("")}</div></div>`).join("");
      const left = c.ask.map((q, qi) => qi).filter((qi) => !C.asked.includes(qi));
      if (left.length) h += `<div class="bb-asks">${left.map((qi) => `<button class="bb-ask" data-bb="ask" data-q="${qi}">${esc(c.ask[qi].q)}</button>`).join("")}</div>`;
    } else {
      h = c[t].map((b, bi) => `<div class="bb-block ${t === "docs" ? "doc" : ""}">${t === "docs" ? `<div class="hd"><b>${esc(b.title)}</b><span>${esc(b.meta)}</span></div>` : `<div class="bb-sect">${esc(b.title)}</div>`}${b.lines.map((l, li) => lineHTML(l, lineKey(t, bi, li))).join("")}</div>`).join("");
    }
    $.panel.innerHTML = h;
    // notebook
    $.slots.innerHTML = Object.keys(c.clues).map((id, i) => {
      const k = C.found[i]; if (!k) return `<div class="bb-slot">Clue ${i + 1}</div>`;
      const cl = c.clues[k]; return `<div class="bb-clue"><b>${esc(cl.t)}</b><span>${esc(cl.n)}</span></div>`;
    }).join("");
    $.cnt.textContent = C.found.length + " of " + need();
    const ready = C.found.length >= need();
    $.solve.disabled = !ready; $.solve.textContent = ready ? "Solve the case" : `Find ${need() - C.found.length} more clue${need() - C.found.length > 1 ? "s" : ""}`;
  }

  function toast(html, ms = 2600) {
    $.toast.innerHTML = html; $.toast.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(() => { $.toast.hidden = true; }, ms);
  }
  const samToast = (t, ms) => toast(`${pic("Sam")}<span>${esc(t)}</span>`, ms);

  function lookup(key) {
    const [t, b, l] = key.split(":"); const c = C.c;
    return norm(t === "ask" ? c.ask[+b].a[+l] : c[t][+b].lines[+l]);
  }

  function inspect(btn) {
    if (mode !== "play") return;
    const key = btn.dataset.k, l = lookup(key);
    if (l.clue) {
      if (C.found.includes(l.clue)) return samToast("Already in your notebook.", 1600);
      C.found.push(l.clue); C.pulse = null;
      render();
      const again = $.panel.querySelector(`[data-k="${key}"]`); again?.classList.add("hit");
      const done = C.found.length >= need();
      toast(`<span>📌</span><span><b style="font-weight:500">Clue found.</b> ${esc(C.c.clues[l.clue].t)}${done ? ". That's everything. Solve the case." : ""}</span>`, 2600);
      if (done) { $.solve.classList.remove("ready"); void $.solve.offsetWidth; $.solve.classList.add("ready"); if (innerWidth > 760) later(() => $.solve.focus({ preventScroll: true }), 200); }
      return;
    }
    if (!C.seen.includes(key)) C.seen.push(key);
    if (l.decoy) { render(); return samToast(l.decoy, 3600); }
    btn.classList.remove("no"); void btn.offsetWidth; btn.classList.add("no", "seen");
    if (C.i === 0 && !C.tipped) { C.tipped = true; return samToast("Nothing unusual there. Look for the line that explains the mistake.", 3200); }
    toast(`<span>Nothing unusual.</span>`, 1300);
  }

  function hint() {
    if (!C || mode !== "play") return;
    const unfound = Object.keys(C.c.clues).filter((id) => !C.found.includes(id));
    if (!unfound.length) return samToast("You've got everything. Solve the case.", 2200);
    if (C.i > 0 && !C.hint) { C.hint = true; }
    const id = unfound[0], tab = tabFor(id), label = TABS.find((t) => t[0] === tab)[1];
    C.pulse = tab; render();
    if (tab === "ask") samToast(C.tab === "ask" ? "Ask it everything. One answer gives it away." : "Try asking the agent.", 3200);
    else samToast(C.tab === tab ? `It's in ${label}. Read every line.` : `Look in ${label}.`, 3000);
  }

  // ---------- solving
  function solve(step) {
    mode = "solve";
    const c = C.c, opts = c[step];
    const head = step === "cause"
      ? `<span class="kick">${caseNo(C.i)}</span><h2>What went wrong?</h2><p>Pick the cause the evidence points to.</p>`
      : `<span class="kick">${caseNo(C.i)}</span><h2>How do you fix it?</h2><p>So it never happens again.</p>`;
    card(`${head}<div class="bb-opts">${opts.map((o, i) => `<button class="bb-opt" data-bb="opt" data-step="${step}" data-i="${i}"><span><kbd>${i + 1}</kbd>${esc(o.t)}</span></button>`).join("")}</div>
      <div class="row" style="justify-content:flex-start;margin-top:4px"><button class="bb-chipbtn" data-bb="back">Back to the evidence</button></div>`, false);
    $.layer.querySelector('[data-bb="back"]').onclick = () => { $.layer.innerHTML = ""; mode = "play"; };
  }

  function pick(b) {
    const step = b.dataset.step, o = C.c[step][+b.dataset.i];
    if (o.ok) {
      b.classList.add("right");
      $.layer.querySelectorAll(".bb-opt").forEach((x) => (x.disabled = true));
      later(() => (step === "cause" ? solve("fix") : solved()), 650);
      return;
    }
    C.wrong++; render();
    b.disabled = true; b.classList.remove("no"); void b.offsetWidth; b.classList.add("no");
    b.insertAdjacentHTML("beforeend", `<span class="why">${esc(o.no)}</span>`);
    $.layer.querySelector(".bb-opt:not(:disabled)")?.focus({ preventScroll: true });
  }

  function solved() {
    mode = "solved";
    const s = Math.max(1, 3 - C.wrong - (C.hint && C.i > 0 ? 1 : 0));
    const st = starsOf(); st[C.i] = Math.max(st[C.i] || 0, s); save("stars", st);
    const last = C.i === CASES.length - 1;
    card(`<span class="bb-stamp">SOLVED</span>
      <span class="kick">${caseNo(C.i)}</span><h2>${esc(C.c.title)}</h2>
      ${stars(s, "bb-big-stars")}
      <p>${C.wrong ? `${C.wrong} wrong guess${C.wrong > 1 ? "es" : ""}` : "No wrong guesses"}${C.hint && C.i > 0 ? ", one hint" : ""}.</p>
      <div class="bb-lesson"><span>What Sam never told it</span>${esc(C.c.lesson)}</div>
      <div class="row"><button class="bb-chipbtn" data-bb="case" data-i="${C.i}">Replay</button><button class="bb-btn dark" data-bb="next">${last ? "Close the file" : "Next case"} <kbd>↵</kbd></button></div>`);
    confetti(s === 3 ? 70 : 30);
    // Sam's closing line, under the card
    later(() => { if (mode === "solved") { const t = document.createElement("div"); t.className = "bb-talk"; t.style.cursor = "default"; t.style.pointerEvents = "none"; t.innerHTML = `${pic("Sam")}<div class="bb-bubble"><div class="nm">Sam</div>${esc(C.c.outro)}</div>`; if (innerWidth > 760 && innerHeight > 820) $.layer.appendChild(t); } }, 900);
  }

  function ending() {
    $.top.hidden = true; $.main.hidden = true;
    talk(["Five cases. Five different mistakes.", "But every one was the same thing.", "Something I never told it.", "You can't trust an agent you never briefed."], () => {
      mode = "end";
      const total = starsOf().reduce((a, b) => a + (b || 0), 0);
      card(`<span class="bb-orb" style="width:64px;height:64px;margin-bottom:4px"><i></i><i></i></span>
        <span class="kick">All five cases closed</span><h2>It was never the black box.</h2>
        <p>Every mistake was something it was never told. Brief it, test it, and give it freedom one rule at a time.</p>
        <div class="bb-big-stars">${total}<span style="font-size:15px;letter-spacing:0;color:#8a8a87"> of 15 stars</span></div>
        <div class="row"><button class="bb-btn" data-bb="board">All cases</button><button class="bb-btn dark" data-bb="deck">See the presentation <kbd>↵</kbd></button></div>`);
      confetti(90);
    });
  }

  function confetti(n) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = document.createElement("div"); c.className = "bb-confetti";
    const cols = ["#7fe0d2", "#3fb8c9", "#2f86d8", "#1d1d1b", "#fff1a8", "#c0392b"];
    for (let i = 0; i < n; i++) { const p = document.createElement("i"); p.style.left = Math.random() * 100 + "%"; p.style.background = cols[i % cols.length]; p.style.setProperty("--dx", (Math.random() * 200 - 100) + "px"); p.style.setProperty("--r", Math.random() * 720 + "deg"); p.style.animationDuration = 1.6 + Math.random() * 1.6 + "s"; p.style.animationDelay = Math.random() * .4 + "s"; c.appendChild(p); }
    root.appendChild(c); later(() => c.remove(), 3800);
  }

  // ---------- keys, open and close
  function key(e) {
    if (!root || root.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      if (mode === "solve") { $.layer.innerHTML = ""; mode = "play"; return; }
      return close();
    }
    if (mode === "talk" && (e.key === "Enter" || e.key === " " || e.key === "ArrowRight")) { e.preventDefault(); return advanceTalk(); }
    if (mode === "solve" && /^[1-4]$/.test(e.key)) { const b = $.layer.querySelectorAll(".bb-opt")[+e.key - 1]; if (b && !b.disabled) { e.preventDefault(); pick(b); } return; }
    if (mode === "play" && !e.metaKey && !e.ctrlKey) {
      const i = "1234".indexOf(e.key);
      if (i >= 0 && document.activeElement?.tagName !== "INPUT") { e.preventDefault(); C.tab = TABS[i][0]; render(); return; }
    }
    if (e.key === "Enter" && mode !== "play" && mode !== "solve") { const b = $.layer.querySelector(".bb-btn.dark"); if (b && document.activeElement !== b) { e.preventDefault(); b.click(); } }
  }

  function open() {
    if (!root) build();
    root.hidden = false; document.body.style.overflow = "hidden";
    addEventListener("keydown", key);
    clearInterval(blinkIv); blinkIv = setInterval(() => { root.querySelectorAll(".bb-orb").forEach((o) => { o.classList.add("blink"); setTimeout(() => o.classList.remove("blink"), 130); }); }, 3400);
    board();
  }
  function close() {
    clearAll(); clearInterval(blinkIv); clearTimeout(toastT); mode = "idle"; talkQ = null;
    root.hidden = true; document.body.style.overflow = ""; removeEventListener("keydown", key);
  }

  window.__needsYou = { open };
  open();
})();
