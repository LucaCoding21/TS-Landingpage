import SpotButton from "@/components/sections/SpotButton";
import { howAfter, howSteps, howTitle } from "@/content-how";
import Clip from "./Clip";
import styles from "./HowTriptych.module.css";

export default function HowTriptych() {
  return (
    <section className={styles.section}>
      <div className={styles.stage}>
        <h2>{howTitle}</h2>
        <ol className={styles.columns}>
          {howSteps.map((step) => (
            <li key={step.title}>
              <div className={styles.media}>
                <Clip name={step.clip} focus={step.focus} />
              </div>
              <div className={styles.copy}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className={styles.bar}>
        <p>
          <b>{howAfter.title}</b> {howAfter.text}
        </p>
        <SpotButton />
      </div>
    </section>
  );
}
