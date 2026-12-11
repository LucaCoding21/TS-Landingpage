import Clip from "@/components/how/Clip";
import { PillarRow } from "@/components/pillars/ThreePillars";
import { workouts } from "@/content-pillars";
import styles from "./Workouts.module.css";

export type WorkoutId = "1" | "2" | "3" | "4" | "5";

export const workoutDrafts: { id: WorkoutId; name: string; detail: string }[] = [
  { id: "1", name: "One video", detail: "All your clips edited into one" },
  { id: "2", name: "Two videos", detail: "Side by side" },
  { id: "3", name: "Three videos", detail: "In a row beside the text" },
  { id: "4", name: "Three big videos", detail: "Across the whole page" },
  { id: "5", name: "Moving row", detail: "Slides slowly, like your photos" },
];

const carry = { name: "training-carry-2", focus: "50% 35%" };
const sled = { name: "training-sled", focus: "35% 50%" };
const deadlift = { name: "training-deadlift", focus: "50% 55%" };

/* The live design (4). Cropped to 4:5 at the same framing, with a lighter
   copy for phones. */
const big = ["carry", "sled", "deadlift"].map((name) => ({
  name: `pillar-3/${name}`,
  focus: "50% 50%",
  small: true,
}));

export default function Workouts({ id }: { id: WorkoutId }) {
  if (id === "4" || id === "5") return <Wide moving={id === "5"} />;
  return <PillarRow pillar={workouts} art={<Beside count={id} />} />;
}

function Beside({ count }: { count: "1" | "2" | "3" }) {
  const clips = {
    "1": [{ name: "training-all", focus: "50% 50%" }],
    "2": [carry, deadlift],
    "3": [carry, sled, deadlift],
  }[count];

  return (
    <div className={`${styles.beside} ${styles[`count${count}`]}`}>
      {clips.map((clip) => (
        <div key={clip.name} className={styles.video}>
          <Clip {...clip} />
        </div>
      ))}
    </div>
  );
}

const row = [
  "training-carry-2-sm",
  "training-sled-sm",
  "training-deadlift-sm",
  "training-carry-sm",
  "training-sled-2-sm",
  "training-deadlift-2-sm",
];

function Wide({ moving }: { moving: boolean }) {
  return (
    <div className={styles.wide}>
      <p className={styles.label}>{workouts.label}</p>
      <h3>{workouts.title}</h3>
      {workouts.text.map((text) => (
        <p key={text}>{text}</p>
      ))}
      {moving ? (
        <div className={styles.row}>
          <div className={styles.track}>
            {row.map((name) => (
              <div key={name} className={styles.video}>
                <Clip name={name} focus="50% 50%" />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className={styles.big}>
          {big.map((clip) => (
            <div key={clip.name} className={styles.video}>
              <Clip {...clip} />
            </div>
          ))}
        </div>
      )}
      <button type="button" className={styles.button}>
        {workouts.cta}
      </button>
    </div>
  );
}
