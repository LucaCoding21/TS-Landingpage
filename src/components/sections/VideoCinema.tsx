import SpotButton from "./SpotButton";
import VslPlayer from "./VslPlayer";
import styles from "./VideoCinema.module.css";

/* Starts on the hero's dark color and ends on the photo section's light one */
export default function VideoCinema() {
  return (
    <section className={styles.section}>
      <h2>The whole program in 68 seconds</h2>
      <div className={styles.video}>
        <VslPlayer />
      </div>
      <SpotButton />
    </section>
  );
}
