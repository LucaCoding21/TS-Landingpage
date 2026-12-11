import type { Pillar } from "@/content-comeback";
import styles from "./Drafts.module.css";

/* `bold` is the big lettering and black button from the old pillar 1 */
export default function Copy({
  pillar,
  bold = false,
}: {
  pillar: Pillar;
  bold?: boolean;
}) {
  return (
    <div className={`${styles.copy} ${bold ? styles.bold : ""}`}>
      <p className={styles.label}>{pillar.label}</p>
      <h3 className={styles.title}>{pillar.title}</h3>
      <p className={styles.text}>{pillar.text}</p>
      <button type="button" className={styles.cta}>
        {pillar.cta}
      </button>
    </div>
  );
}
