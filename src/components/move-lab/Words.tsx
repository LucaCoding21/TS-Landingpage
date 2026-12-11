"use client";

import { useState } from "react";
import { wordMoves } from "@/content-moves";
import LoopClip from "./LoopClip";
import styles from "./Moves.module.css";

/* One clip at a time. When it ends, the next word lights up. */
export default function Words() {
  const [current, setCurrent] = useState(0);
  const next = (current + 1) % wordMoves.length;

  return (
    <section className={styles.section}>
      <div className={styles.words}>
        <ul className={styles.wordList}>
          {wordMoves.map(({ clip, word, life }, i) => (
            <li key={clip} className={i === current ? styles.on : ""}>
              <button
                type="button"
                aria-pressed={i === current}
                onClick={() => setCurrent(i)}
              >
                {word}
              </button>
              <div className={styles.lifeLine} aria-hidden={i !== current}>
                <p>{life}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className={`${styles.clip} ${styles.wordClip}`}>
          <LoopClip
            key={current}
            name={wordMoves[current].clip}
            onEnded={() => setCurrent(next)}
          />
        </div>
      </div>
    </section>
  );
}
