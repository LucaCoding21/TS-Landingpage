/* Icons for the three benefits in the phone hero's "What you get" box, in
   the same order as `points` in content-hero.ts. Picked 2026-12-11.
   The artwork is copied as-is from two free icon sets: Tabler Icons
   (MIT, tabler.io/icons) and Lucide (ISC, lucide.dev). They are lines
   drawn in currentColor on a 24px grid. */

const svg = (key: string, children: React.ReactNode) => (
  <svg key={key} viewBox="0 0 24 24" aria-hidden="true">
    {children}
  </svg>
);

export const benefitIcons = [
  /* Coaching on correct form: a person with a check (Tabler user-check) */
  svg(
    "user-check",
    <>
      <path d="M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0" />
      <path d="M6 21v-2a4 4 0 0 1 4 -4h4" />
      <path d="M15 19l2 2l4 -4" />
    </>,
  ),

  /* Mobility training for stiff joints: a lunge stretch (Tabler stretching) */
  svg(
    "stretching",
    <>
      <path d="M14 5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
      <path d="M5 20l5 -.5l1 -2" />
      <path d="M18 20v-5h-5.5l2.5 -6.5l-5.5 1l1.5 2" />
    </>,
  ),

  /* Joint-friendly strength training: a flexed arm (Lucide biceps-flexed) */
  svg(
    "biceps-flexed",
    <>
      <path d="M12.409 13.017A5 5 0 0 1 22 15c0 3.866-4 7-9 7-4.077 0-8.153-.82-10.371-2.462-.426-.316-.631-.832-.62-1.362C2.118 12.723 2.627 2 10 2a3 3 0 0 1 3 3 2 2 0 0 1-2 2c-1.105 0-1.64-.444-2-1" />
      <path d="M15 14a5 5 0 0 0-7.584 2" />
      <path d="M9.964 6.825C8.019 7.977 9.5 13 8 15" />
    </>,
  ),
];
