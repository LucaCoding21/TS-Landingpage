import Logo from "@/components/heroes/Logo";
import { headlines, note, points } from "@/content-hero";
import { benefitIcons } from "./icons";
import styles from "./PhoneHero.module.css";

const copy = headlines.named;

/* The phone hero, picked 2026-12-11 (draft 6, "Centered"): the headline,
   offer, benefits and button all fit on the first screen. No photo: the
   clips right under it show the training instead. Desktop keeps LabHero. */
export default function PhoneHero() {
  return (
    <section className={styles.hero}>
      <Logo color="black" className={styles.logo} />

      <div className={styles.body}>
        <div className={styles.titleBox}>
          <h1 className={styles.title}>
            <span>{copy.words[0]}</span> <span>{copy.words[1]}</span>
          </h1>
        </div>
        <p className={styles.line}>{copy.line}</p>
        <p className={styles.offer}>
          <span>{copy.offer}</span>
        </p>
        <p className={styles.lead}>{copy.lead}</p>

        <div className={styles.box}>
          <p className={styles.boxTitle}>What you get:</p>
          <ul className={styles.icons}>
            {points.map((point, i) => (
              <li key={point.title}>
                <span className={styles.icon}>{benefitIcons[i]}</span>
                {point.title}
              </li>
            ))}
          </ul>
        </div>

        <button type="button" className={styles.cta}>
          {copy.cta}
        </button>
        <p className={styles.note}>{copy.note ?? note}</p>
      </div>
    </section>
  );
}
