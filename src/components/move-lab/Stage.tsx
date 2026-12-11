"use client";

import { useRef, useState, type CSSProperties } from "react";
import { stageClips } from "@/content-moves";
import LoopClip from "./LoopClip";
import styles from "./Stage.module.css";

const count = stageClips.length;
const clipAt = (i: number) => stageClips[((i % count) + count) % count];

/* A fan of clips. The middle one plays, then the next one slides in. The
   outermost card on each side is hidden, so nothing pops in or out. */
export default function Stage() {
  const [middle, setMiddle] = useState(0);
  const touchX = useRef(0);

  return (
    <section id="videos" className={styles.section} aria-label="Training videos">
      <div
        className={styles.stage}
        onTouchStart={(event) => {
          touchX.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          const moved = event.changedTouches[0].clientX - touchX.current;
          if (Math.abs(moved) > 40) setMiddle(middle + (moved < 0 ? 1 : -1));
        }}
      >
        {[-3, -2, -1, 0, 1, 2, 3].map((offset) => {
          const i = middle + offset;
          return (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              className={styles.card}
              style={
                { "--offset": offset, "--far": Math.abs(offset) } as CSSProperties
              }
              onClick={() => setMiddle(i)}
            >
              <LoopClip
                name={clipAt(i)}
                active={offset === 0}
                onEnded={() => setMiddle(i + 1)}
              />
            </button>
          );
        })}
      </div>

      <div className={styles.arrows}>
        <button type="button" aria-label="Previous video" onClick={() => setMiddle(middle - 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button type="button" aria-label="Next video" onClick={() => setMiddle(middle + 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
