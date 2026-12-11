import Image from "next/image";
import { cta, note, poster } from "@/content-men";
import Logo from "./Logo";
import styles from "./HeroPoster.module.css";

/* Flat blue poster with the cutout sitting on the floor band. */
export default function HeroPoster() {
  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <Logo color="white" />
        <h1 className={styles.title}>Men Over 40</h1>
        <p className={styles.line}>{poster.line}</p>
        <p className={styles.lead}>{poster.lead}</p>
        <button type="button" className={styles.cta}>
          {cta}
        </button>
        <p className={styles.note}>{note}</p>
      </div>

      <Image
        className={styles.man}
        src="/images/men/man.webp"
        alt="Man in a red training top holding his toes on a gym mat"
        width={899}
        height={798}
        sizes="(max-width: 820px) 100vw, 48vw"
        quality={90}
        preload
      />

      <ul className={styles.floor} aria-label="What you get">
        {poster.benefits.map((b) => (
          <li key={b.title}>
            <b>{b.title}</b>
            <span>{b.detail}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
