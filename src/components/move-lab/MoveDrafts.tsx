import {
  lifeMoves,
  lifeTitle,
  rowClips,
  wallClips,
  wallTitle,
} from "@/content-moves";
import LoopClip from "./LoopClip";
import Stage from "./Stage";
import Words from "./Words";
import styles from "./Moves.module.css";

/* Slides like the old photos, but with moving clips */
function Row() {
  return (
    <section className={`${styles.section} ${styles.rowSection}`}>
      <div className={styles.track}>
        {/* Printed twice so the loop has no gap */}
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0}>
            {rowClips.map((name) => (
              <li key={name} className={styles.clip}>
                <LoopClip name={name} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}

/* Each exercise next to the everyday thing it helps with */
function Life() {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>{lifeTitle}</h2>
      <ul className={styles.life}>
        {lifeMoves.map(({ clip, life }) => (
          <li key={clip}>
            <div className={styles.clip}>
              <LoopClip name={clip} />
            </div>
            <p>{life}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* One big clip, three small ones and a bold line */
function Wall() {
  return (
    <section className={styles.section}>
      <div className={styles.wall}>
        <div className={`${styles.clip} ${styles.wallBig}`}>
          <LoopClip name={wallClips.big} />
        </div>
        <h2 className={styles.wallText}>
          <span>{wallTitle[0]}</span> <b>{wallTitle[1]}</b>
        </h2>
        {wallClips.small.map((name) => (
          <div key={name} className={styles.clip}>
            <LoopClip name={name} />
          </div>
        ))}
      </div>
    </section>
  );
}

export const moveSections = [
  { name: "Sliding row", node: <Row /> },
  { name: "Real life", node: <Life /> },
  { name: "Video wall", node: <Wall /> },
  { name: "Big words", node: <Words /> },
  { name: "Center stage", node: <Stage /> },
];
