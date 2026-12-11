import Clip from "@/components/how/Clip";
import Copy from "@/components/pillar-lab/Copy";
import styles from "@/components/pillar-lab/Drafts.module.css";
import { energy } from "@/content-comeback";

/* Pillar 1. Lettering matches the kettlebell design in pillar 2 */
export default function EnergyVideo() {
  return (
    <div className={`${styles.row} ${styles.videoRow} ${styles.wordsFirst}`}>
      <div className={styles.video}>
        <Clip name="pillar-1" focus="50% 50%" small />
      </div>
      <Copy pillar={energy} bold />
    </div>
  );
}
