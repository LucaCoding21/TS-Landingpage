import SpotButton from "@/components/sections/SpotButton";
import { howAfter, howSteps, howTitle } from "@/content-how";
import Clip from "./Clip";
import styles from "./HowColumns.module.css";

export default function HowColumns() {
  return (
    <section className={styles.section}>
      <div className={styles.head}>
        <h2>{howTitle}</h2>
        <div>
          <p>
            <b>{howAfter.title}</b> {howAfter.text}
          </p>
          <SpotButton />
        </div>
      </div>
      <ol className={styles.columns}>
        {howSteps.map((step) => (
          <li key={step.title}>
            <div className={styles.media}>
              <Clip name={step.clip} focus={step.focus} />
            </div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
