/* Hero copy. The first one is live, the rest are old drafts. */

export type Benefit = { title: string; detail: string };

export const cta = "Claim your free spot";
export const note = "Coaching spots are limited.";

const scan: Benefit = {
  title: "Free body scan",
  detail: "DEXA and VO2 max",
};

const nutrition: Benefit = {
  title: "Nutrition plan",
  detail: "Tailored to you",
};

/* The first two benefits stay the same. The third one follows the angle. */
const withThird = (title: string, detail: string): Benefit[] => [
  scan,
  nutrition,
  { title, detail },
];

/* 1. The live hero: The 14-Day Comeback, $14 for 14 days */
export const behind = {
  /* Two parts, because phones stack the headline on two lines */
  title: ["Burnaby", "40+"],
  line: "The 14-Day Comeback",
  lead: "Start feeling like yourself again, even if you’re tired, achy or haven’t worked out in years.",
  benefits: [
    { title: "More energy", detail: "Have some left after work" },
    { title: "Less stiffness", detail: "Get out of bed easier" },
    { title: "More strength", detail: "Carry groceries in one trip" },
  ] as Benefit[],
  cta: "Start my comeback for $14",
  note: "14 days of small group training, six per class.",
};

/* 2. Mobility */
export const poster = {
  line: "Touch your toes again.",
  lead: "A free 2-week mobility program built for your body, not a 25-year-old’s.",
  benefits: withThird("Mobility plan", "Tailored to you"),
};

/* 3. Know your numbers */
export const numbers = {
  line: "You know your credit score. Do you know your VO2 max?",
  fields: [
    { label: "Body fat", unit: "%" },
    { label: "Muscle", unit: "lb" },
    { label: "Bone density", unit: "g/cm²" },
    { label: "VO2 max", unit: "ml/kg/min" },
  ],
  fieldsCaption: "Yours to fill in. Free with the 2-week program.",
  benefits: withThird("Fitness plan", "Built from your results"),
};

/* 4. Lower back */
export const forty = {
  line: "Get your back back.",
  lead: "Two free weeks of training that looks after your lower back.",
  benefits: withThird("Lower back plan", "Tailored to you"),
};

/* 5. Coaching, with the sign-up form in the hero */
export const coach = {
  line: "Two weeks with your own coach, free.",
  benefits: withThird("Fitness plan", "Tailored to you"),
  consent:
    "By providing your telephone number and submitting this form, you consent to receive recurring automated, AI-assisted promotional and personalized marketing text messages from Gravity Transformation. Message & data rates may apply. Message frequency may vary. Reply HELP for help or STOP to opt-out. Consent is not a condition of purchase.",
};

/* 6. Strength */
export const stack = {
  line: "Start where you are.",
  lead: "Two free weeks of strength training set to your level, not your college max.",
  benefits: withThird("Strength plan", "Tailored to you"),
};
