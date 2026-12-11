import type { PillarCopy } from "@/components/pillars/ThreePillars";

type Draft = {
  id: string;
  name: string;
  detail: string;
  copy: Omit<PillarCopy, "label">;
};

const scanList = {
  listTitle: "Your body scan includes:",
  list: [
    "DEXA scan to see your body fat, muscle and bone density.",
    "VO2 max test to see how fit your heart and lungs are.",
    "Your health age and fitness age, so you know how old your body really is.",
  ],
};

/* Pillar 1. Drafts 1 to 5 each lean on one reason to buy, 6 to 10 on objects. */
export const scanDrafts: Draft[] = [
  {
    id: "1",
    name: "Body age",
    detail: "Curiosity: a question they can't answer without you",
    copy: {
      title: "How old is your body, really?",
      text: "Two people can both be 52. One has the body of a 42-year-old. The other, 62. Our free body scan tells you which one you are, so we can build your plan around it.",
      ...scanList,
      cta: "Yes! Tell me my body’s real age",
    },
  },
  {
    id: "2",
    name: "Check engine light",
    detail: "Urgency: a warning they've been ignoring",
    copy: {
      title: "That achy back is your check engine light",
      text: "You’d never drive around for years with that light on. But most of us do it with our bodies. Before you train, we’ll run a full body scan for free and find out what needs work.",
      ...scanList,
      cta: "Yes! I want my free body scan",
    },
  },
  {
    id: "3",
    name: "Same weight",
    detail: "Relief: so that's why nothing worked",
    copy: {
      title: "Your scale is only telling you half the story",
      text: "You can weigh the same as you did 15 years ago and still have more fat and less muscle. It happens to most of us as we get older, and a scale can’t see it. Our scan can.",
      ...scanList,
      cta: "Yes! Show me my real numbers",
    },
  },
  {
    id: "4",
    name: "Safety first",
    detail: "Trust: for anyone scared of getting hurt",
    copy: {
      title: "We check your body before you lift a thing",
      text: "Worried about hurting your back? Good. So are we. That’s why we scan you first, so your coach knows exactly what you’re ready for and what to leave alone.",
      ...scanList,
      cta: "Yes! I want my free body scan",
    },
  },
  {
    id: "5",
    name: "Free value",
    detail: "Deal: shows what they'd normally pay",
    copy: {
      title: "Get $600 of body testing for free",
      text: "These are the same kinds of tests pro athletes get, and most places charge a lot for them. You’ll get both before you’ve paid us a cent, so you know exactly where you’re starting from.",
      cta: "Yes! Claim my free tests",
    },
  },
  {
    id: "6",
    name: "Clipboard",
    detail: "The twin of your meal plan graphic",
    copy: {
      title: "A free body scan, so there’s no guesswork",
      text: "Most people are just guessing at the gym. Before your first class, we’ll test your body, so you know exactly where you’re starting from. Then we’ll build your plan around your results.",
      ...scanList,
      cta: "Yes! I want my free body scan",
    },
  },
  {
    id: "7",
    name: "Birthday cake",
    detail: "Body age, but warm and friendly",
    copy: {
      title: "Your cake says 52. What does your body say?",
      text: "Some 52-year-olds have the body of a 40-year-old. Some have the body of a 65-year-old. Our free scan tells you your real number, then we build your plan to bring it down.",
      ...scanList,
      cta: "Yes! Tell me my body’s real age",
    },
  },
  {
    id: "8",
    name: "Results envelope",
    detail: "Suspense: the answer is right there",
    copy: {
      title: "What would your results say?",
      text: "How much muscle do you have? How much fat? How fit is your heart? Most people over 40 have no idea. You’ll know before your first class, for free.",
      ...scanList,
      cta: "Yes! I want my results",
    },
  },
  {
    id: "9",
    name: "Four answers",
    detail: "Simple: one object for each thing you learn",
    copy: {
      title: "Four things your mirror can’t tell you",
      text: "Looking in the mirror only shows you the outside. Before your first class, you’ll get a free DEXA scan and VO2 max test that show you what’s really going on, so we can build your plan around it.",
      cta: "Yes! I want my free body scan",
    },
  },
  {
    id: "10",
    name: "Magnifying glass",
    detail: "See inside, without looking medical",
    copy: {
      title: "See what’s really going on inside",
      text: "You can’t fix what you can’t see. Our free body scan shows you what a mirror and a scale never will, so we can build your plan around your body instead of guessing.",
      ...scanList,
      cta: "Yes! Show me what’s inside",
    },
  },
];
