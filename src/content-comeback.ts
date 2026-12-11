/* The three pillars of The 14-Day Comeback. Pillar 3 is still in
   content-pillars.ts, because it didn't change. */
export const comebackIntro = {
  before: "Here’s how",
  highlight: "your 14 days",
  after: "work…",
};

export type Pillar = {
  label: string;
  title: string;
  text: string;
  cta: string;
};

export const energy: Pillar = {
  label: "Pillar #1",
  title: "Get your energy back",
  text: "Too tired? Not sure what to do? Come anyway. Let’s bring back the you from 10 years ago, the one with energy to spare.",
  cta: "Yes! I want my energy back",
};

export const move: Pillar = {
  label: "Pillar #2",
  title: "Move freely again",
  text: "Bend, reach and get off the floor without thinking twice. We’ll work on your mobility and balance, so you feel loose and steady on your feet.",
  cta: "Yes! I want to move freely again",
};

/* Pillar 1, draft 3: tap how you feel, see how the class changes */
export const energyPicker = {
  question: "How’s your energy today?",
  levels: [
    {
      name: "Low",
      title: "We’ll take it easy.",
      text: "Lighter weights, longer breaks and gentle moves to wake your body up.",
    },
    {
      name: "Okay",
      title: "We’ll find a steady pace.",
      text: "Your usual moves, with a break whenever you need one.",
    },
    {
      name: "Great",
      title: "We’ll push a little.",
      text: "A bit more weight, with your coach right there watching.",
    },
  ],
};

/* Pillar 2, draft 3: a 10-second balance test */
export const balanceTest = {
  question: "Can you balance for 10 seconds?",
  how: "Stand near a wall, press start and lift one foot.",
  start: "Start",
  during: "Hold on to the wall if you need to.",
  done: "Time’s up! Did you make it?",
  yes: { button: "Yes, easy", text: "Nice! We’ll help you stay that steady." },
  no: { button: "Not quite", text: "That’s okay. That’s exactly what we’ll work on." },
  again: "Try again",
};
