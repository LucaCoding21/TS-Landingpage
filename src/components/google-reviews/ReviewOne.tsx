"use client";

import { useState } from "react";
import { googleReviews } from "@/content-reviews";
import { GoogleLogo, Stars } from "./Stars";
import styles from "./ReviewOne.module.css";

export default function ReviewOne() {
  const [active, setActive] = useState(0);
  const count = googleReviews.length;
  const move = (step: number) => setActive((active + step + count) % count);

  return (
    <section className={styles.section} aria-label="Google reviews">
      <button type="button" className={styles.arrow} aria-label="Previous review" onClick={() => move(-1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      </button>

      <div className={styles.middle}>
        <div className={styles.top}>
          <GoogleLogo />
          <Stars />
        </div>
        {/* All five share one spot, so the section never changes height */}
        <div className={styles.stack} aria-live="polite">
          {googleReviews.map((review, i) => (
            <figure key={review.name} data-active={i === active} aria-hidden={i !== active}>
              <blockquote>{review.quote}</blockquote>
              <figcaption>{review.name}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <button type="button" className={styles.arrow} aria-label="Next review" onClick={() => move(1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      </button>
    </section>
  );
}
