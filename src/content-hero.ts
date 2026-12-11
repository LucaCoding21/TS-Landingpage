/* Hero drafts. Every version is one layout + one photo + one headline. */

export type LayoutId = "dark" | "amber" | "cream" | "gym" | "real";
export type PhotoId = "kettlebell" | "bag" | "man";
export type HeadlineId =
  | "burnaby"
  | "comeback"
  | "again"
  | "energy"
  | "days"
  | "named"
  | "price"
  | "outcome";
export type HeroPick = {
  layout: LayoutId;
  photo: PhotoId;
  headline: HeadlineId;
};

export const layouts: Record<LayoutId, string> = {
  dark: "Dark gym",
  amber: "Bright amber",
  cream: "Front and center",
  gym: "Sunny gym",
  real: "Real photo",
};

/* Cut out of the gym photos. Width and height are the file's real size. */
export const photos: Record<
  PhotoId,
  { name: string; alt: string; width: number; height: number }
> = {
  kettlebell: {
    name: "Kettlebell woman",
    alt: "Smiling woman in her forties lifting a kettlebell over her head",
    width: 727,
    height: 1129,
  },
  bag: {
    name: "Weight bag woman",
    alt: "Woman lunging with a weight bag on her shoulders",
    width: 624,
    height: 1069,
  },
  man: {
    name: "Teal shirt man",
    alt: "Man in his forties leaning into a sprint",
    width: 631,
    height: 730,
  },
};

const lead =
  "Start feeling like yourself again, even if you’re tired, achy or don’t know where to start.";
const line = "The 14-Day Comeback for Burnaby 40+";
const cta = "Start my comeback for $14";

export const note = "14 days of small group training, six per class.";

const shortLead = "Even if you’re tired, achy or don’t know where to start.";
const offerNote = "Due to limited coaching capacity, slots are limited.";

/* The title is what they get, the detail is why they want it */
export const points = [
  { title: "Coaching on correct form", detail: "Know you’re doing it right" },
  { title: "Mobility training for stiff joints", detail: "Get out of bed easier" },
  { title: "Joint-friendly strength training", detail: "Say yes to the hike" },
];

/* `stack` and `row` are how wide the headline is, in em, on two lines and on
   one. They let the letters grow to fill whatever space they're in. */
export const headlines: Record<
  HeadlineId,
  {
    name: string;
    words: [string, string];
    stack: number;
    row: number;
    /* Small line above the headline */
    kicker?: string;
    line?: string;
    /* What they get and what it costs, highlighted */
    offer?: string;
    lead: string;
    cta: string;
    note?: string;
  }
> = {
  comeback: {
    name: "Burnaby’s 40+ Comeback",
    words: ["Burnaby’s 40+", "Comeback"],
    stack: 4.5,
    row: 7.7,
    line: "Feel like yourself again",
    lead: "A 14-day program for anyone who’s tired, achy or hasn’t worked out in years.",
    cta,
  },
  again: {
    name: "Feel like you again",
    words: ["Feel like", "you again"],
    stack: 3,
    row: 5.8,
    line,
    lead: "For anyone who’s tired, achy or hasn’t worked out in years.",
    cta,
  },
  energy: {
    name: "Get your energy back",
    words: ["Get your", "energy back"],
    stack: 3.82,
    row: 6.65,
    line,
    lead,
    cta,
  },
  days: {
    name: "14 days. $14.",
    words: ["14 days.", "$14."],
    stack: 2.4,
    row: 3.6,
    line,
    lead,
    cta: "Start my comeback",
  },
  burnaby: {
    name: "Burnaby 40+",
    words: ["Burnaby", "40+"],
    stack: 2.62,
    row: 4,
    line: "The 14-Day Comeback",
    lead,
    cta,
  },

  /* The three ways of explaining the offer that William is choosing between */
  named: {
    name: "Offer line",
    words: ["Burnaby", "35+"],
    stack: 2.62,
    row: 4,
    line: "From stiff and achy to strong and mobile",
    offer: "14 days of small group training for $14",
    lead: "Start feeling like yourself again, even if you’re tired or don’t know where to start.",
    cta: "Start my 14 days for $14",
    note: offerNote,
  },
  price: {
    name: "Price headline",
    words: ["14 days", "for $14"],
    stack: 2.22,
    row: 4.45,
    kicker: "The 14-Day Comeback · Burnaby 40+",
    line: "Small group training to feel like yourself again",
    lead: shortLead,
    cta,
    note: offerNote,
  },
  outcome: {
    name: "Outcome headline",
    words: ["Feel like yourself", "again in 14 days"],
    stack: 5.5,
    row: 10.45,
    kicker: "The 14-Day Comeback · Burnaby 40+",
    offer: "Small group training for $14",
    lead: shortLead,
    cta,
    note: offerNote,
  },
};

export const offerVersions: HeadlineId[] = ["named", "price", "outcome"];

export const versions: HeroPick[] = [
  { layout: "amber", photo: "kettlebell", headline: "again" },
  { layout: "dark", photo: "kettlebell", headline: "comeback" },
  { layout: "gym", photo: "bag", headline: "energy" },
  { layout: "cream", photo: "man", headline: "burnaby" },
  { layout: "amber", photo: "bag", headline: "days" },
  { layout: "dark", photo: "man", headline: "energy" },
  { layout: "real", photo: "kettlebell", headline: "again" },
];
