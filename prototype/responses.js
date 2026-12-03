// Prepared responses for each item that needs the planner.
// pick: the agent's recommendation (null when it shouldn't guess).
const RESPONSES = {
  p1: {
    pick: "approve",
    approve: { draft: "Hi Lena,\n\nSorry, that's on us. I should have told you transfers closed that night. I've moved your ticket to Owen, and he'll get it by email shortly.\n\nFernway Forum team", send: "Transfer & send" },
    decline: { draft: "Hi Lena,\n\nSorry for the confusion. Transfers closed 7 days before the event, and I should have told you the deadline was that night. We can't move the ticket now, so we've refunded it in full, and Owen can register at the same price.\n\nFernway Forum team" },
    ask: { draft: "Hi Lena,\n\nSorry for the confusion. Could you send me Owen's full name and email? Then we'll sort the transfer for you today.\n\nFernway Forum team" },
  },
  a1: {
    pick: "approve",
    approve: { draft: "Hi Tomás,\n\nGood news. Saltbox Kitchen will make your lunches and the welcome dinner in a separate prep area, seal them, and label them with your name. Just let a server know who you are and they'll bring yours out.\n\nSee you next week,\nFernway Forum team" },
    decline: { draft: "Hi Tomás,\n\nThank you for explaining. Our caterer can't fully guarantee food made away from gluten, and we don't want to promise something that could make you unwell. You're welcome to bring your own meals, and we'll set aside a fridge and microwave for you in the speaker lounge.\n\nFernway Forum team" },
    ask: { draft: "Hi Tomás,\n\nThanks, that's helpful. So we can brief the caterer properly: are oats a problem for you too, and will you be at the welcome dinner as well as the lunches?\n\nFernway Forum team" },
  },
  a2: {
    pick: "approve",
    approve: { draft: "Hi Hannah,\n\nSorry about that. Our checkout charged you in Canadian dollars by mistake. We've refunded CA$115, which brings your total back to US$450. You'll see it on your card in 3 to 5 business days.\n\nFernway Forum team", send: "Refund & send" },
    decline: { draft: "Hi Hannah,\n\nThanks for checking. Tickets for attendees based in Canada are priced in Canadian dollars, so CA$615 is the right price for your registration. If you're based somewhere else, reply here and we'll look into it.\n\nFernway Forum team" },
    ask: { draft: "Hi Hannah,\n\nSorry for the confusion. Could you send a screenshot of the price you saw at checkout? Then we can sort out the difference straight away.\n\nFernway Forum team" },
  },
  n1: {
    pick: "approve",
    approve: { draft: "Hi Kai,\n\nThanks for the update. The second screen makes sense for the breakout room. I've signed the updated agreement.\n\nAlex", send: "Sign & send" },
    decline: { draft: "Hi Kai,\n\nThanks for sending this over. We'll use the breakout room's built-in screen instead, so let's keep the signed agreement as it is.\n\nAlex" },
    ask: { draft: "Hi Kai,\n\nThanks for this. Before I sign, could you confirm the extra $640 covers setup and a technician for the breakout room?\n\nAlex" },
  },
  s1: {
    pick: "approve",
    approve: { draft: "Hi Rosa,\n\nThanks for flagging this early. Please go ahead and move 8 guests to the Quayline for the second night at the same rate, with the car between hotels. We'll send you the names by end of day.\n\nMeridian Days team" },
    decline: { draft: "Hi Rosa,\n\nThanks for letting us know. We'd really like to keep the group together at the Wharfside. Could you check whether any rooms open up, or offer those 8 guests a different room category at the group rate?\n\nMeridian Days team" },
    ask: { draft: "Hi Rosa,\n\nThanks for flagging this. Before we decide: how often does the car run between the two hotels, and is breakfast included at the Quayline?\n\nMeridian Days team" },
  },
  a3: {
    pick: null,
    approve: { draft: "Hi Leila,\n\nOf course. We've moved your session to Day 1 at 15:30, in the same room. Your updated schedule will be in the speaker app shortly.\n\nMeridian Days team" },
    decline: { draft: "Hi Leila,\n\nThanks for letting us know. Day 1 is fully booked, but we can move you to the first slot on Day 2 at 09:00, so you'll be done well before lunch. Would that work?\n\nMeridian Days team" },
    ask: { draft: "Hi Leila,\n\nSorry to hear about the flight change. What time do you need to leave the venue on Day 2? That will help us find the best slot for you.\n\nMeridian Days team" },
  },
  n2: {
    pick: "approve",
    approve: { draft: "Hi Mara,\n\nThanks. We've paid the $2,150 deposit today. Looking forward to working with you.\n\nAlex", send: "Pay & send" },
    decline: { draft: "Hi Mara,\n\nThanks for sending this. Our agreement has the deposit due 30 days before the event, so we'll pay it on 2026-12-27. Let me know if I've got that wrong.\n\nAlex" },
    ask: { draft: "Hi Mara,\n\nThanks. Could you add our purchase order number, MPD-0412, to the invoice? Our finance team needs it before they can pay.\n\nAlex" },
  },
};
const OPTION_LABELS = { approve: "Approve", decline: "Decline", ask: "Ask" };
