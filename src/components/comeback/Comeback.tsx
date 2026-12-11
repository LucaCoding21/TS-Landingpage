import type { ReactNode } from "react";
import { comebackIntro } from "@/content-comeback";
import styles from "./Comeback.module.css";

/* The three pillars */
export default function Comeback({
  first,
  second,
  third,
}: {
  first: ReactNode;
  second: ReactNode;
  third: ReactNode;
}) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.intro}>
          {comebackIntro.before} <em>{comebackIntro.highlight}</em>{" "}
          {comebackIntro.after}
        </h2>
        <div id="pillar-1" className={styles.slot}>
          {first}
        </div>
        <div id="pillar-2" className={styles.slot}>
          {second}
        </div>
        <div id="pillar-3">{third}</div>
      </div>
    </section>
  );
}
