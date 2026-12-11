import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { PillarRow } from "@/components/pillars/ThreePillars";
import { bodyCheckCopy } from "@/content-body-check";
import { icons } from "./icons";
import styles from "./BodyCheck.module.css";

export type BodyCheckId = "1" | "2" | "3" | "4" | "5";

export const bodyChecks: { id: BodyCheckId; name: string; detail: string }[] = [
  { id: "1", name: "Sunny amber", detail: "Your old one, with a new photo" },
  { id: "2", name: "Handwritten", detail: "Cream, with notes and arrows" },
  { id: "3", name: "Calm green", detail: "Soft and premium" },
  { id: "4", name: "Fresh blue", detail: "Like a friendly health app" },
  { id: "5", name: "Bold 40+", detail: "Your hero's big lettering" },
];

/* Branding for the text and button. Anything left out stays amber. */
const brands: Record<BodyCheckId, CSSProperties> = {
  "1": {},
  "2": { "--label-font": "var(--font-palace), cursive", "--label-size": "46px", "--label-weight": 400, "--radius": "14px" },
  "3": {
    "--head": "var(--font-lora), serif",
    "--head-weight": 600,
    "--label-font": "var(--font-lora), serif",
    "--accent": "#4d7a58",
    "--ink": "#1b3226",
    "--cta": "#2f5d43",
    "--cta-text": "#fff",
    "--radius": "99px",
  },
  "4": {
    "--body": "var(--font-figtree), sans-serif",
    "--head": "var(--font-figtree), sans-serif",
    "--head-weight": 800,
    "--label-font": "var(--font-figtree), sans-serif",
    "--accent": "#1f6fd6",
    "--ink": "#0e2a47",
    "--cta": "#1f6fd6",
    "--cta-text": "#fff",
    "--radius": "16px",
  },
  "5": {
    "--head": "var(--font-league), sans-serif",
    "--head-weight": 400,
    "--head-size": "clamp(46px, 5vw, 74px)",
    "--label-font": "var(--font-league), sans-serif",
    "--label-size": "40px",
    "--label-weight": 400,
    "--cta": "#15110d",
    "--cta-text": "#fff",
  },
} as Record<BodyCheckId, CSSProperties>;

const arts: Record<BodyCheckId, ReactNode> = {
  "1": <Sunny />,
  "2": <Notes />,
  "3": <Calm />,
  "4": <Fresh />,
  "5": <Bold />,
};

export default function BodyCheck({ id }: { id: BodyCheckId }) {
  return (
    <div className={`${styles.brand} ${styles[`b${id}`]}`} style={brands[id]}>
      <PillarRow pillar={bodyCheckCopy} art={arts[id]} />
    </div>
  );
}

/* Someone cut out of their photo. Sizes and spots are in % of the box width. */
function Person({ name, alt, size }: { name: string; alt: string; size: [number, number] }) {
  return (
    <div className={styles.frame}>
      <Image
        className={styles.person}
        src={`/images/people/${name}.webp`}
        alt={alt}
        width={size[0]}
        height={size[1]}
        sizes="(max-width: 860px) 90vw, 560px"
        quality={90}
      />
    </div>
  );
}

function Lines({ d, dots = [] }: { d: string; dots?: [number, number][] }) {
  return (
    <svg className={styles.lines} viewBox="0 0 100 110" aria-hidden="true">
      <path d={d} />
      {dots.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" />
      ))}
    </svg>
  );
}

const spot = (left: number, top: number) =>
  ({ left: `${left}%`, top: `${(top / 110) * 100}%` }) as CSSProperties;

function Sunny() {
  return (
    <div className={`${styles.box} ${styles.sunny}`}>
      <div className={styles.shape} />
      <Person name="mat" alt="Smiling older woman at the gym" size={[877, 1887]} />
      <Lines
        d="M28 36L54 47M82 51L71 60M20 69L30 77M74 92L52 84"
        dots={[[54, 47], [71, 60], [30, 77], [52, 84]]}
      />
      <span style={spot(2, 29)}>Heart and lungs</span>
      <span style={spot(76, 43)}>Muscle</span>
      <span style={spot(5, 62)}>Bones</span>
      <span style={spot(69, 89)}>Body fat</span>
    </div>
  );
}

function Notes() {
  return (
    <div className={`${styles.box} ${styles.notes}`}>
      <div className={styles.shape} />
      <Person name="stretch" alt="Older woman stretching" size={[1221, 1751]} />
      <Lines d="M19 19C20 27 25 33 33 35M33 35l-5.4 1.4M33 35l-3-4.8M88 16C91 22 91 27 87 33M87 33l.4-5.8M87 33l5-2.8M78 64C70 66 62 65 54 59M54 59l5.6.6M54 59l1.4 5.4M22 92C30 94 37 92 42 85M42 85l-5.4 1.4M42 85l.4 5.6" />
      <span style={spot(6, 9)}>Muscle</span>
      <span style={spot(76, 6)}>Bones</span>
      <span style={spot(79, 57)}>
        Heart
        <br />
        and lungs
      </span>
      <span style={spot(0, 84)}>Body fat</span>
    </div>
  );
}

function Calm() {
  return (
    <div className={`${styles.box} ${styles.calm}`}>
      <div className={styles.shape} />
      <Person name="twist" alt="Older woman stretching on a mat" size={[1305, 1796]} />
      <Lines
        d="M45 41H74M58 51L64 60H74M43 64L52 79H74M71 88L76 98H80"
        dots={[[45, 41], [58, 51], [43, 64], [71, 88]]}
      />
      <span style={spot(75, 41)}>Heart and lungs</span>
      <span style={spot(75, 60)}>Muscle</span>
      <span style={spot(75, 79)}>Body fat</span>
      <span style={spot(81, 98)}>Bones</span>
    </div>
  );
}

function Fresh() {
  const cards: { icon: keyof typeof icons; text: string; left: number; top: number }[] = [
    { icon: "heart", text: "Heart and lungs", left: 53, top: 14 },
    { icon: "muscle", text: "Muscle", left: 68, top: 60 },
    { icon: "fat", text: "Body fat", left: -4, top: 56 },
    { icon: "bones", text: "Bones", left: 58, top: 88 },
  ];
  return (
    <div className={`${styles.box} ${styles.fresh}`}>
      <div className={styles.shape} />
      <Person name="squat" alt="Older man doing a squat" size={[989, 1599]} />
      {cards.map(({ icon, text, left, top }) => (
        <span key={text} className={styles[icon]} style={spot(left, top)}>
          <i>
            <svg viewBox={icons[icon].box} aria-hidden="true">
              <path d={icons[icon].d} />
            </svg>
          </i>
          {text}
        </span>
      ))}
    </div>
  );
}

function Bold() {
  return (
    <div className={`${styles.box} ${styles.bold}`}>
      <b aria-hidden="true">40+</b>
      <Person name="kettlebell" alt="Older man lifting a kettlebell" size={[977, 1872]} />
      {/* Forearm, upper arm, chest, belly */}
      <Lines
        d="M34 66H41.5V28M34 76.4H46.5V43M34 86.8H62V66M34 97.2H58"
        dots={[[41.5, 28], [46.5, 43], [62, 66], [58, 97.2]]}
      />
      <ul>
        <li>Bones</li>
        <li>Muscle</li>
        <li>Heart and lungs</li>
        <li>Body fat</li>
      </ul>
    </div>
  );
}
