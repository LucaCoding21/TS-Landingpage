import SpotButton from "@/components/sections/SpotButton";
import { howAfter, howSteps, howTitle } from "@/content-how";
import Clip from "./Clip";
import styles from "./HowRows.module.css";

export default function HowRows() {
  return (
    <section className={styles.section}>
      <h2>{howTitle}</h2>
      <ol className={styles.rows}>
        {howSteps.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <div className={styles.media}>
              <Clip name={step.clip} focus={step.focus} />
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
