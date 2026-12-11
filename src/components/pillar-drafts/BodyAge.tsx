"use client";

import { useEffect, useState } from "react";
import styles from "./ScanDrafts.module.css";

/* They set their age. Their body's age keeps spinning, out of focus. */
export default function BodyAge() {
  const [age, setAge] = useState(52);
  const [guess, setGuess] = useState(47);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(
      () => setGuess(age - 10 + Math.floor(Math.random() * 24)),
      110,
    );
    return () => clearInterval(timer);
  }, [age]);

  return (
    <div className={`${styles.box} ${styles.dark} ${styles.age}`}>
      <div className={styles.numbers}>
        <div>
          <p>Your birthday says</p>
          <b>{age}</b>
        </div>
        <div>
          <p>Your body says</p>
          <b className={styles.hidden} aria-label="Unknown">
            {guess}
          </b>
        </div>
      </div>
      <label className={styles.slider}>
        <span>Slide to your age</span>
        <input
          type="range"
          min={40}
          max={80}
          value={age}
          onChange={(event) => setAge(Number(event.target.value))}
          style={
            { "--fill": `${((age - 40) / 40) * 100}%` } as React.CSSProperties
          }
        />
      </label>
    </div>
  );
}
