import Image from "next/image";
import { cta, forty, note } from "@/content-men";
import Logo from "./Logo";
import styles from "./HeroForty.module.css";

/* Black poster: a huge red 40 with the man sitting in front of it. */
export default function HeroForty() {
  return (
    <section className={styles.hero}>
      <Logo color="white" className={styles.logo} />

      <div className={styles.lockup}>
        <h1>
          <span className={styles.over}>Men Over</span>{" "}
          <span className={styles.number}>40</span>
        </h1>
        <Image
          className={styles.man}
          src="/images/men/man-mono.webp"
          alt="Man sitting on a gym mat, stretching forward to his feet"
          width={899}
          height={798}
          sizes="(max-width: 820px) 90vw, 40vw"
          quality={90}
          preload
        />
      </div>

      <div className={styles.left}>
        <p className={styles.line}>{forty.line}</p>
        <p className={styles.lead}>{forty.lead}</p>
      </div>

      <div className={styles.right}>
        <ul className={styles.list} aria-label="What you get">
          {forty.benefits.map((b) => (
            <li key={b.title}>
              <b>{b.title}</b>
              <span>{b.detail}</span>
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
