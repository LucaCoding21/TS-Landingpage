"use client";

import { useImperativeHandle, useRef, useState, type Ref } from "react";
import styles from "./VslPlayer.module.css";

export default function VslPlayer({ ref }: { ref?: Ref<HTMLVideoElement> }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  useImperativeHandle(ref, () => video.current as HTMLVideoElement);

  return (
    <div className={styles.player}>
      <video
        ref={video}
        src="/videos/vsl.mp4"
        poster="/videos/vsl-poster.jpg"
        controls={started}
        playsInline
        preload="metadata"
        onPlay={() => setStarted(true)}
      />
      {!started && (
        <button
          type="button"
          className={styles.play}
          aria-label="Play the video, 1 minute 8 seconds"
          onClick={() => video.current?.play()}
        >
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 4.5v15l13-7.5z" fill="currentColor" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
