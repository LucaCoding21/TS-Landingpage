"use client";

import { useRef } from "react";
import SpotButton from "./SpotButton";
import VslPlayer from "./VslPlayer";
import styles from "./VideoChapters.module.css";

/* Times follow the on-screen text in the video */
const chapters = [
  { at: 11, time: "0:11", title: "Why most workouts don’t fit your body" },
  { at: 14, time: "0:14", title: "Why big classes can’t coach you" },
  { at: 28, time: "0:28", title: "Your scan and movement assessment" },
  { at: 37, time: "0:37", title: "Your health age" },
];

export default function VideoChapters() {
  const video = useRef<HTMLVideoElement>(null);

  function playFrom(seconds: number) {
    if (!video.current) return;
    video.current.currentTime = seconds;
    video.current.play();
  }

  return (
    <section className={styles.section}>
      <div className={styles.video}>
        <VslPlayer ref={video} />
      </div>
      <div className={styles.side}>
        <h2>See how it works</h2>
        <ul className={styles.list}>
          {chapters.map((chapter) => (
            <li key={chapter.at}>
              <button type="button" onClick={() => playFrom(chapter.at)}>
                <span className={styles.time}>{chapter.time}</span>
                {chapter.title}
              </button>
            </li>
          ))}
        </ul>
        <div className={styles.action}>
          <SpotButton />
        </div>
      </div>
    </section>
  );
}
