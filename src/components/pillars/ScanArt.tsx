import Clip from "@/components/how/Clip";
import BodyScan from "./BodyScan";
import styles from "./ScanArt.module.css";

/* Cut from the main video */
const dexa = <Clip name="scan-dexa" focus="50% 45%" />;

export default function ScanArt() {
  return (
    <div className={styles.box} aria-hidden="true">
      <div className={styles.back} />
      <div className={styles.panel}>
        <BodyScan className={styles.body} />
        <div className={styles.beam} />
        <ul className={styles.legend}>
          <li>Body fat</li>
          <li>Muscle</li>
          <li>Bone</li>
        </ul>
      </div>
      <div className={`${styles.round} ${styles.bottom}`}>{dexa}</div>
    </div>
  );
}
