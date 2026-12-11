import Image from "next/image";
import { cta, note, numbers } from "@/content-men";
import Logo from "./Logo";
import styles from "./HeroNumbers.module.css";

/* Split layout. The blank scan results are the hook. */
export default function HeroNumbers() {
  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <Logo color="black" className={styles.logo} />
        <h1 className={styles.title}>Men Over 40</h1>
        <p className={styles.line}>{numbers.line}</p>

        <dl className={styles.report}>
          {numbers.fields.map((field) => (
            <div key={field.label}>
              <dt>{field.label}</dt>
              <dd>
                <span className={styles.blank} aria-label="blank" />
                {field.unit}
              </dd>
            </div>
          ))}
        </dl>
        <p className={styles.caption}>{numbers.fieldsCaption}</p>

        <div className={styles.action}>
          <button type="button" className={styles.cta}>
            {cta}
          </button>
          <p className={styles.note}>{note}</p>
        </div>

        <ul className={styles.list} aria-label="What you get">
          {numbers.benefits.map((b) => (
            <li key={b.title}>
              <b>{b.title}</b> {b.detail}
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.photo}>
        <Image
          src="/images/men/photo.jpg"
          alt="Man in a red training top stretching on a gym mat"
          width={2000}
          height={1335}
          sizes="(max-width: 820px) 160vw, 75vw"
          quality={90}
          preload
        />
      </div>
    </section>
  );
}
