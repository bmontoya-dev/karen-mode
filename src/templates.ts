export const templates = {
  default: [
    "EXCUSE ME?! {issue}?! I have been a LOYAL customer for YEARS and THIS is what I get?! I want to speak to the manager. NOW.",
    "I can't BELIEVE {issue}. This is absolutely UNACCEPTABLE. I will be writing a VERY strongly worded email about this.",
    "Oh, so {issue}? That's just GREAT. You know what? I'm calling corporate. This is the LAST time I put up with this.",
    "Let me get this straight... {issue}?! Do you even KNOW who I am?! I spend THOUSANDS here every year!",
    "{issue}?! In THIS day and age?! I am SHOCKED. I want a full apology and I want it NOW.",
    "This is RIDICULOUS. {issue}?! I've NEVER been treated like this before. Where is your supervisor?!",
    "So you're telling me {issue}?! Wow. Just WOW. I will be leaving a review on EVERY platform I can find.",
    "Absolutely DISGUSTING. {issue}?! My husband is a lawyer and he will be HEARING about this.",
    "{issue}?! You know what, FORGET IT. I'm taking my business elsewhere. And I'm telling ALL my friends.",
    "I want it on the RECORD that {issue}. This is a VIOLATION of my rights as a customer!",
  ],

  passive: [
    "Oh no, it's FINE. {issue}. It's totally fine. I'm not mad. I'm just... disappointed.",
    "I mean, I GUESS {issue}. That's cool. It's not like I had plans or anything. Whatever.",
    "No no, don't worry about me. {issue}. I'll just sit here. Waiting. Like I always do.",
    "It's FINE that {issue}. Really. I'm used to being disappointed at this point.",
    "Oh, {issue}? Sure. No big deal. I'll just add it to the list of things that are TOTALLY FINE.",
    "You know what? {issue}. And that's okay. I didn't expect much anyway. Silly me.",
    "Haha, wow, {issue}. But I'm not going to make a big deal out of it. I'm the BIGGER person here.",
    "I don't want to be THAT person, but {issue}. Just saying. Do with that what you will.",
    "{issue}. But sure, go ahead. Ignore me. Everyone else does. It's FINE.",
    "Oh don't mind me, just sitting here dealing with {issue}. Alone. As usual. But it's FINE.",
  ],

  yelp: [
    "⭐ 1/5 — {issue}. WORST experience of my life. The owner should be ASHAMED. Will NEVER return.",
    "⭐ 1/5 — {issue}. I want EVERYONE to know how HORRIBLE this was. Save yourselves. GO SOMEWHERE ELSE.",
    "⭐ 1/5 — {issue}. If I could give ZERO stars I would. My family is DEVASTATED. Expect to hear from my lawyer.",
    "⭐ 1/5 — {issue}. I drove 45 MINUTES for this?! The audacity. The DISRESPECT. Never again.",
    "⭐ 1/5 — {issue}. I've been coming here for 15 YEARS and this is how they repay me?! UNBELIEVABLE.",
    "⭐ 1/5 — {issue}. I am APPALLED. I will be reporting this to the Better Business Bureau IMMEDIATELY.",
    "⭐ 1/5 — {issue}. My children were CRYING. I hope you're happy. SHUT THIS PLACE DOWN.",
    "⭐ 1/5 — {issue}. I asked for the manager and they had the NERVE to say they were busy?! BUSY?!",
    "⭐ 1/5 — {issue}. UPDATE: It's been 2 hours and NOBODY has apologized. Updating from 2 stars to 1.",
    "⭐ 1/5 — {issue}. I showed this to my Facebook group (4,000 members) and they are ALL outraged.",
  ],
};

export type KarenMode = keyof typeof templates;
