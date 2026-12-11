import SpotButton from "@/components/sections/SpotButton";
import { faqs, ps } from "@/content-faq";
import styles from "./Faq.module.css";

export default function Faq() {
  return (
    <section className={styles.section}>
      <h2>Frequently asked questions</h2>

      <div className={styles.list}>
        {faqs.map(({ question, answer }) => (
          <details key={question} className={styles.item}>
            <summary>
              {question}
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M3 10h14" />
                <path className={styles.upright} d="M10 3v14" />
              </svg>
            </summary>
            <div className={styles.answer}>
              {answer.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </details>
        ))}
      </div>

      <div className={styles.end}>
        <SpotButton />
        <p className={styles.note}>Small groups, so spots are limited.</p>
      </div>

      <div className={styles.ps}>
        {ps.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </section>
  );
}
