import { stageClips } from "@/content-moves";
import LoopClip from "./LoopClip";
import styles from "./MovingClips.module.css";

function Row({ clips }: { clips: string[] }) {
  return (
    <div className={styles.row}>
      <div className={styles.track}>
        {/* Printed twice so the loop has no gap */}
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0}>
            {clips.map((name) => (
              <li key={name}>
                <LoopClip name={name} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/* The training clips in one strip that glides past, like the old photo
   strips. Each clip only loads and plays while it's on screen. */
export default function MovingClips() {
  return (
    <section id="videos" className={styles.section} aria-label="Training videos">
      <Row clips={stageClips} />
    </section>
  );
}
