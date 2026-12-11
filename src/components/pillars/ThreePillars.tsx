import type { ReactNode } from "react";
import Image from "next/image";
import CheckIcon from "@/components/CheckIcon";
import Clip from "@/components/how/Clip";
import {
  nutrition,
  pillarsIntro,
  scan,
  workouts,
} from "@/content-pillars";
import type { Theme } from "./brandings";
import ScanArt from "./ScanArt";
import Showcase, { type ShowcaseId } from "./Showcase";
import styles from "./ThreePillars.module.css";

/* Same zigzag layout as the original pink section */
export default function ThreePillars({
  theme,
  showcase,
  first,
  third,
}: {
  theme: Theme;
  showcase?: ShowcaseId;
  /* Drafts to show in place of pillar 1 or 3 */
  first?: ReactNode;
  third?: ReactNode;
}) {
  return (
    <section className={`${styles.section} ${styles[theme]}`}>
      <div className={styles.container}>
        <h2 className={styles.intro}>
          {pillarsIntro.before} <em>{pillarsIntro.highlight}</em>{" "}
          {pillarsIntro.after}
        </h2>

        <div id="scan">
          {first ?? <PillarRow pillar={scan} art={<ScanArt />} />}
        </div>

        <div className={`${styles.pillar} ${styles.first}`}>
          <ListCopy pillar={nutrition} />
          <MealArt />
        </div>

        <div id="workouts">
          {third ?? <WorkoutPillar theme={theme} showcase={showcase} />}
        </div>
      </div>
    </section>
  );
}

export type PillarCopy = {
  label: string;
  title: string;
  text: string | string[];
  listTitle?: string;
  list?: string[];
  cta: string;
};

/* One pillar on its own, for trying out ideas. Picture left, text right. */
export function PillarRow({ pillar, art }: { pillar: PillarCopy; art: ReactNode }) {
  return (
    <div className={`${styles.pillar} ${styles.second}`}>
      <ListCopy pillar={pillar} />
      {art}
    </div>
  );
}

export function PillarSection({ children }: { children: ReactNode }) {
  return (
    <section className={`${styles.section} ${styles.amber}`}>
      <div className={styles.container}>{children}</div>
    </section>
  );
}

/* A pillar's text, checklist and button */
function ListCopy({ pillar }: { pillar: PillarCopy }) {
  return (
    <div className={styles.copy}>
      <p className={styles.label}>{pillar.label}</p>
      <h3>{pillar.title}</h3>
      <div className={styles.divider} />
      {[pillar.text].flat().map((text) => (
        <p key={text}>{text}</p>
      ))}
      {pillar.listTitle && (
        <p className={styles.listTitle}>{pillar.listTitle}</p>
      )}
      <ul className={styles.list}>
        {pillar.list?.map((item) => (
          <li key={item}>
            <CheckIcon className={styles.check} />
            {item}
          </li>
        ))}
      </ul>
      <button type="button" className={styles.button}>
        <span>{pillar.cta}</span>
      </button>
    </div>
  );
}

/* The workout pillar alone, for comparing video layouts */
export function WorkoutPillarOnly({ showcase }: { showcase: ShowcaseId }) {
  return (
    <section className={`${styles.section} ${styles.amber}`}>
      <div className={styles.container}>
        <WorkoutPillar theme="amber" showcase={showcase} />
      </div>
    </section>
  );
}

function WorkoutPillar({
  theme,
  showcase,
}: {
  theme: Theme;
  showcase?: ShowcaseId;
}) {
  return (
    <div className={`${styles.pillar} ${styles.second}`}>
      <div className={styles.copy}>
        <p className={styles.label}>{workouts.label}</p>
        <h3>{workouts.title}</h3>
        <div className={styles.divider} />
        {workouts.text.map((text) => (
          <p key={text}>{text}</p>
        ))}
        <button type="button" className={styles.button}>
          <span>{workouts.cta}</span>
        </button>
      </div>
      {showcase ? <Showcase id={showcase} /> : <WorkoutArt theme={theme} />}
    </div>
  );
}

function Rings() {
  return (
    <svg className={styles.rings} viewBox="0 0 200 200" aria-hidden="true">
      {[70, 78, 87, 97].map((r, i) => (
        <circle
          key={r}
          cx="100"
          cy="100"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={i === 0 ? 0.9 : 0.45}
        />
      ))}
    </svg>
  );
}

/* A meal plan sheet with three bowls around it */
function MealArt() {
  return (
    <div className={styles.meal} aria-hidden="true">
      <Rings />
      <div className={styles.dots} />
      <div className={styles.back} />
      <div className={styles.sheet}>
        <b>Your meal plan</b>
        {["Breakfast", "Lunch", "Dinner"].map((meal) => (
          <div key={meal}>
            <span>{meal}</span>
            <i />
            <i />
          </div>
        ))}
      </div>
      <Image className={styles.bowl1} src="/images/bowls/salad.webp" alt="" width={482} height={482} />
      <Image className={styles.bowl2} src="/images/bowls/veggies.webp" alt="" width={434} height={434} />
      <Image className={styles.bowl3} src="/images/bowls/pasta.webp" alt="" width={316} height={316} />
    </div>
  );
}

const clips = {
  amber: { name: "training-carry", focus: "50% 42%" },
  green: { name: "training-sled", focus: "50% 45%" },
  red: { name: "training-deadlift", focus: "50% 55%" },
  teal: { name: "training-carry", focus: "50% 42%" },
};

function WorkoutArt({ theme }: { theme: Theme }) {
  return (
    <div className={styles.workout}>
      <Rings />
      <div className={styles.dots} />
      <div className={styles.dots2} />
      <div className={styles.shape} />
      {theme === "blue" ? (
        <Image
          className={styles.man}
          src="/images/men/man.webp"
          alt="Man in a red training top stretching on a gym mat"
          width={899}
          height={798}
          sizes="(max-width: 900px) 100vw, 700px"
          quality={90}
        />
      ) : (
        <div className={styles.window}>
          <Clip {...clips[theme]} />
        </div>
      )}
    </div>
  );
}
