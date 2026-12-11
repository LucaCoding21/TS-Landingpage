import CheckIcon from "@/components/CheckIcon";
import VslPlayer from "@/components/sections/VslPlayer";
import { videoBenefits, videoTitle } from "@/content-video";
import styles from "./VslSplit.module.css";

export default function VslSplit() {
  return (
    <section className={styles.section}>
      <div className={styles.panel}>
        <div className={styles.copy}>
          <h2>
            {videoTitle.start} {videoTitle.end}
          </h2>
          <ul>
            {videoBenefits.map((benefit) => (
              <li key={benefit.title}>
                <CheckIcon className={styles.check} />
                {benefit.text}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.video}>
          <VslPlayer />
        </div>
      </div>
    </section>
  );
}
