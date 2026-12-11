/* The video section under the main video. Each clip is a short silent loop in
   /public/videos/move, with a .jpg of the same name for its first frame. */
export type Move = { clip: string; word: string; life: string };

const squat = { clip: "squat", word: "Bend", life: "Get up from any chair" };
const hips = { clip: "hips", word: "Stretch", life: "Tie your shoes with ease" };
const balance = { clip: "balance", word: "Balance", life: "Stay steady on your feet" };
const floor = { clip: "floor", word: "Kneel", life: "Get off the floor easier" };
const lunge = { clip: "lunge", word: "Climb", life: "Take the stairs with ease" };
const carry = { clip: "carry", word: "Carry", life: "Bring in all the groceries in one trip" };
const bump = { clip: "bump", word: "Smile", life: "Go home feeling good" };

/* 1. Sliding row. Ordered so the same person is never next to themselves. */
export const rowClips = [
  "squat",
  "balance",
  "lunge",
  "band",
  "floor",
  "hips",
  "carry",
  "lift",
  "bump",
];

/* 2. Real life */
export const lifeTitle = "Every move is for real life";
export const lifeMoves: Move[] = [squat, balance, floor, lunge, hips, carry];

/* 3. Wall */
export const wallTitle = ["Not a weight loss program.", "A comeback."];
export const wallClips = { big: "band", small: ["balance", "floor", "bump"] };

/* 4. Big words */
export const wordMoves: Move[] = [squat, hips, balance, carry, bump];

/* 5. Stage: the one on the page. Two clips of each person (the woman lunging only
   has one), spaced out so nobody is on screen twice at the same time. */
export const stageClips = [
  "band", // Brad
  "balance", // Susan
  "lunge", // woman lunging
  "lift", // man in blue, over the bar
  "floor", // woman in pink
  "bump", // fist bump woman
  "carry", // Brad
  "hips", // Susan
  "press", // man in blue
  "kneel", // woman in pink
  "bridge", // fist bump woman
];
