import type { CSSProperties } from "react";
import Image from "next/image";
import { cta, note, stack } from "@/content-men";
import Logo from "./Logo";
import styles from "./HeroStack.module.css";

/* Plates above and below the 40, which lines up with the headline */
const plates = [20, 30, 40, 50, 60, 70, 80, 90].map((weight) => ({
  weight,
  offset: weight / 10 - 4,
}));

/* The headline ends on a weight stack with the pin set at 40. */
export default function HeroStack() {
  return (
    <section className={styles.hero}>
      <Logo color="black" className={styles.logo} />

      <h1 className={styles.title}>
        <span className={styles.words}>Men Over</span>{" "}
        <span className={styles.stack}>
          <span className={styles.rods} aria-hidden="true" />
          {plates.map(({ weight, offset }) => (
            <span
              key={weight}
              className={`${styles.plate} ${weight === 40 ? styles.selected : ""}`}
              style={{ "--offset": offset } as CSSProperties}
              aria-hidden={weight !== 40}
            >
              {weight}
            </span>
          ))}
          <span className={styles.pin} aria-hidden="true" />
        </span>
      </h1>

      <Image
        className={styles.man}
        src="/images/men/man.webp"
        alt="Man in a red training top stretching on a gym mat"
        width={899}
        height={798}
        sizes="(max-width: 820px) 90vw, 36vw"
        quality={90}
        preload
      />

      <div className={styles.copy}>
        <p className={styles.line}>{stack.line}</p>
        <p className={styles.lead}>{stack.lead}</p>
        <ul className={styles.list} aria-label="What you get">
          {stack.benefits.map((b) => (
            <li key={b.title}>
              <b>{b.title}</b> {b.detail}
            </li>
          ))}
        </ul>
        <button type="button" className={styles.cta}>
          {cta}
        </button>
        <p className={styles.note}>{note}</p>
      </div>
    </section>
  );
}
