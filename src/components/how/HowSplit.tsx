import SpotButton from "@/components/sections/SpotButton";
import { howAfter, howSteps, howTitle } from "@/content-how";
import Clip from "./Clip";
import styles from "./HowSplit.module.css";

/* Same parts as the hero: dark picture, tall headline, ruled list, button */
export default function HowSplit() {
  return (
    <section className={styles.section}>
      <div className={styles.media}>
        <Clip name="training-carry" focus="50% 42%" />
      </div>
      <div className={styles.panel}>
        <h2>{howTitle}</h2>
        <ol className={styles.list}>
          {howSteps.map((step) => (
            <li key={step.title}>
              <b>{step.title}</b>
              <span>{step.text}</span>
            </li>
          ))}
          <li>
            <b>{howAfter.title}</b>
            <span>{howAfter.text}</span>
          </li>
        </ol>
        <SpotButton />
      </div>
    </section>
  );
}
