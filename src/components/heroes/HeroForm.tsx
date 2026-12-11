import Image from "next/image";
import CheckIcon from "@/components/CheckIcon";
import { coach, cta } from "@/content-men";
import Logo from "./Logo";
import styles from "./HeroForm.module.css";

/* Mirrored photo with the sign-up form built into the hero. */
export default function HeroForm() {
  return (
    <section className={styles.hero}>
      <div className={styles.scene}>
        <div className={styles.photo}>
          <Image
            src="/images/men/photo.jpg"
            alt="A trainer coaching a man through a stretch"
            fill
            sizes="(max-width: 820px) 150vw, 85vw"
            quality={90}
            preload
          />
        </div>

        <div className={styles.copy}>
          <Logo color="white" />
          <h1 className={styles.title}>Men Over 40</h1>
          <p className={styles.line}>{coach.line}</p>
          <ul className={styles.list} aria-label="What you get">
            {coach.benefits.map((b) => (
              <li key={b.title}>
                <CheckIcon className={styles.check} />
                <span>
                  <b>{b.title}</b> {b.detail.toLowerCase().replace("dexa", "DEXA").replace("vo2", "VO2")}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Not connected yet: wire this up to your email or CRM tool. */}
      <form className={styles.form}>
        <label>
          Full name
          <input name="name" type="text" autoComplete="name" />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <button type="button" className={styles.cta}>
          {cta}
        </button>
        <p className={styles.consent}>{coach.consent}</p>
      </form>
    </section>
  );
}
