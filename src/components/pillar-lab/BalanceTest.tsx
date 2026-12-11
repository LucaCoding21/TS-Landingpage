"use client";

import { useEffect, useState } from "react";
import { balanceTest as copy } from "@/content-comeback";
import styles from "./Drafts.module.css";

type Step = "ready" | "timing" | "done" | "yes" | "no";

export default function BalanceTest() {
  const [step, setStep] = useState<Step>("ready");
  const [left, setLeft] = useState(10);

  useEffect(() => {
    if (step !== "timing") return;
    const timer = setTimeout(() => {
      if (left > 1) setLeft(left - 1);
      else setStep("done");
    }, 1000);
    return () => clearTimeout(timer);
  }, [step, left]);

  const start = () => {
    setLeft(10);
    setStep("timing");
  };

  return (
    <div className={`${styles.card} ${styles.test}`} aria-live="polite">
      {step === "ready" && (
        <>
          <p className={styles.question}>{copy.question}</p>
          <p>{copy.how}</p>
          <button type="button" className={styles.go} onClick={start}>
            {copy.start}
          </button>
        </>
      )}

      {step === "timing" && (
        <>
          <p className={styles.count}>{left}</p>
          <div className={styles.meter} aria-hidden="true">
            <i style={{ width: `${(11 - left) * 10}%` }} />
          </div>
          <p>{copy.during}</p>
        </>
      )}

      {step === "done" && (
        <>
          <p className={styles.question}>{copy.done}</p>
          <div className={styles.choices}>
            <button type="button" onClick={() => setStep("yes")}>
              {copy.yes.button}
            </button>
            <button type="button" onClick={() => setStep("no")}>
              {copy.no.button}
            </button>
          </div>
        </>
      )}

      {(step === "yes" || step === "no") && (
        <>
          <p className={styles.question}>{copy[step].text}</p>
          <button type="button" className={styles.again} onClick={start}>
            {copy.again}
          </button>
        </>
      )}
    </div>
  );
}
