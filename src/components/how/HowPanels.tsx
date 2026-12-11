import SpotButton from "@/components/sections/SpotButton";
import { howAfter, howSteps, howTitle } from "@/content-how";
import Clip from "./Clip";
import styles from "./HowPanels.module.css";

export default function HowPanels() {
  return (
    <section className={styles.section}>
      <ol>
        {howSteps.map((step, i) => (
          <li key={step.title} className={styles.panel}>
            <div className={styles.media}>
              <Clip name={step.clip} focus={step.focus} />
            </div>
            <div className={styles.copy}>
              {i === 0 ? (
                <h2 className={styles.kicker}>{howTitle}</h2>
              ) : (
                <p className={styles.kicker} aria-hidden="true">
                  {howTitle}
                </p>
              )}
              <div>
                <h3>{step.title}</h3>
                <p className={styles.text}>{step.text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className={styles.end}>
        <p>
          <b>{howAfter.title}</b> {howAfter.text}
        </p>
        <SpotButton />
      </div>
    </section>
  );
}
