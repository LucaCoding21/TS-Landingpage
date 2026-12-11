"use client";

import { useState } from "react";
import SpotButton from "./SpotButton";
import StoryPhoto from "./StoryPhoto";
import { storyList } from "./stories";
import styles from "./PhotoSpotlight.module.css";

export default function PhotoSpotlight() {
  const [active, setActive] = useState(1);
  const story = storyList[active];

  return (
    <section className={styles.section}>
      <div className={styles.big}>
        <StoryPhoto
          key={story.src}
          story={story}
          sizes="(max-width: 900px) 100vw, 56vw"
        />
      </div>

      <div className={styles.side}>
        <h2>Will you be next?</h2>
        <p className={styles.name} aria-live="polite">
          {story.name}
        </p>
        <ul className={styles.thumbs}>
          {storyList.map((item, i) => (
            <li key={item.src}>
              <button
                type="button"
                aria-label={`Show ${item.name}`}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                <StoryPhoto story={item} sizes="160px" decorative />
              </button>
            </li>
          ))}
        </ul>
        <div className={styles.action}>
          <SpotButton />
          <p>Individual results vary.</p>
        </div>
      </div>
    </section>
  );
}
