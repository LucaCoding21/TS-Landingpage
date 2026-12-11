import Image from "next/image";
import { behind } from "@/content-men";
import Logo from "./Logo";
import styles from "./HeroBehind.module.css";

/* Full-bleed photo. The headline sits between the wall and the people. */
export default function HeroBehind() {
  return (
    <section className={styles.hero}>
      <Logo color="white" className={styles.logo} />

      <div className={styles.scene}>
        <div className={styles.stage}>
          <div className={styles.wall}>
            <Image
              src="/images/men/photo.jpg"
              alt=""
              fill
              sizes="(max-width: 980px) 200vw, 100vw"
              quality={90}
              preload
            />
          </div>
          <h1 className={styles.title}>
            <span>{behind.title[0]}</span> <span>{behind.title[1]}</span>
          </h1>
          <Image
            className={styles.people}
            src="/images/men/people.webp"
            alt="A trainer watching a man in his fifties stretch on a gym mat"
            fill
            sizes="(max-width: 980px) 200vw, 100vw"
            quality={90}
            loading="eager"
          />
        </div>

        <div className={styles.panel}>
          <p className={styles.line}>{behind.line}</p>
          <p className={styles.lead}>{behind.lead}</p>
          <ul className={styles.list} aria-label="What you get">
            {behind.benefits.map((b) => (
              <li key={b.title}>
                <b>{b.title}</b>
                <span>{b.detail}</span>
              </li>
            ))}
          </ul>
          <button type="button" className={styles.cta}>
            {behind.cta}
          </button>
          <p className={styles.note}>{behind.note}</p>
        </div>
      </div>
    </section>
  );
}
