import Clip from "@/components/how/Clip";
import styles from "./Showcase.module.css";

export type ShowcaseId = "1" | "2" | "3";

export const showcases: { id: ShowcaseId; name: string; detail: string }[] = [
  { id: "1", name: "One big, two small", detail: "Clean grid" },
  { id: "2", name: "Layered", detail: "Built like the meal plan above it" },
  { id: "3", name: "Moving columns", detail: "Drifts slowly, like your photo strips" },
];

/* The training videos beside pillar 2 */
export default function Showcase({ id }: { id: ShowcaseId }) {
  if (id === "1") return <Grid />;
  if (id === "2") return <Layered />;
  return <Columns />;
}

function Grid() {
  return (
    <div className={`${styles.box} ${styles.grid}`}>
      <div>
        <Clip name="training-carry-2" focus="50% 40%" />
      </div>
      <div>
        <Clip name="training-deadlift-sm" focus="50% 62%" />
      </div>
      <div>
        <Clip name="training-sled-sm" focus="50% 58%" />
      </div>
    </div>
  );
}

function Layered() {
  return (
    <div className={`${styles.box} ${styles.layered}`}>
      <div className={styles.sheet} />
      <div className={styles.main}>
        <Clip name="training-carry-2" focus="50% 35%" />
      </div>
      <div className={`${styles.round} ${styles.round1}`}>
        <Clip name="training-deadlift-sm" focus="50% 62%" />
      </div>
      <div className={`${styles.round} ${styles.round2}`}>
        <Clip name="training-sled-sm" focus="50% 56%" />
      </div>
    </div>
  );
}

/* The middle clips get cut off at the edges, so keep faces at the ends */
const columns = [
  ["training-carry-2-sm", "training-deadlift-2-sm", "training-sled-2-sm"],
  ["training-deadlift-sm", "training-sled-sm", "training-carry-sm"],
];

function Columns() {
  return (
    <div className={`${styles.box} ${styles.columns}`}>
      {columns.map((names) => (
        <div key={names[0]} className={styles.column}>
          {names.map((name) => (
            <div key={name}>
              <Clip name={name} focus="50% 58%" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
