"use client";

import { useState } from "react";
import { energyPicker } from "@/content-comeback";
import styles from "./Drafts.module.css";

export default function EnergyPicker() {
  const [level, setLevel] = useState(0);
  const { title, text } = energyPicker.levels[level];

  return (
    <div className={styles.card}>
      <p className={styles.question} id="energy-question">
        {energyPicker.question}
      </p>
      <div className={styles.choices} role="group" aria-labelledby="energy-question">
        {energyPicker.levels.map(({ name }, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === level}
            onClick={() => setLevel(i)}
          >
            <svg viewBox="0 0 34 16" aria-hidden="true">
              <rect x="1" y="1" width="28" height="14" rx="3.5" />
              <path d="M32 5.5v5" />
              {[0, 1, 2].slice(0, i + 1).map((bar) => (
                <rect key={bar} className={styles.bar} x={4 + bar * 8} y="4" width="6" height="8" rx="1.5" />
              ))}
            </svg>
            {name}
          </button>
        ))}
      </div>
      <div className={styles.answer} aria-live="polite">
        <b>{title}</b>
        <p>{text}</p>
      </div>
    </div>
  );
}
