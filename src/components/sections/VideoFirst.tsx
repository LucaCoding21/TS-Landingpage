import SpotButton from "./SpotButton";
import VslPlayer from "./VslPlayer";
import styles from "./VideoFirst.module.css";

/* Giant headline tucked behind the video, like the hero */
export default function VideoFirst() {
  return (
    <section className={styles.section}>
      <h2>Watch this first</h2>
      <div className={styles.video}>
        <VslPlayer />
      </div>
      <SpotButton dark />
    </section>
  );
}
