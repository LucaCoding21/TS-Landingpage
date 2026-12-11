import VslPlayer from "@/components/sections/VslPlayer";
import { videoBenefits, videoTitle } from "@/content-video";
import styles from "./VslAmber.module.css";

export default function VslAmber() {
  return (
    <section className={styles.section}>
      <div className={styles.band}>
        <h2>
          {videoTitle.start} {videoTitle.end}
        </h2>
      </div>
      <div className={styles.body}>
        <div className={styles.video}>
          <VslPlayer />
        </div>
        <ul>
          {videoBenefits.map((benefit) => (
            <li key={benefit.title}>{benefit.text}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
