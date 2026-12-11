"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./LazyVideo.module.css";

const phone = "(max-width: 860px)";

/* A silent clip that shows its still frame right away, only downloads the
   video once it comes near the screen, and only plays while it's on it.
   The video fades in over the still once it's playing, so there's never a
   blank or half-loaded flash. Phones get the smaller copy when there is
   one. `file` and `phoneFile` are paths without the extension. */
export default function LazyVideo({
  file,
  phoneFile,
  still,
  eagerStill = false,
  focus = "50% 50%",
  active = true,
  onEnded,
}: {
  file: string;
  phoneFile?: string;
  /* The first frame, shown until the video plays */
  still: string;
  /* Load the still right away, for clips that slide in from the side */
  eagerStill?: boolean;
  focus?: string;
  active?: boolean;
  /* Plays once and calls this, instead of looping */
  onEnded?: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [chosen, setChosen] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);

  /* Picks the file once the clip is within a screen's reach */
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const small = phoneFile && window.matchMedia(phone).matches;
        setChosen(small ? phoneFile : file);
        observer.disconnect();
      },
      { rootMargin: "600px 400px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [file, phoneFile]);

  /* Plays while it's on screen */
  useEffect(() => {
    const video = ref.current;
    if (!video || !chosen) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!active || still) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.2 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [active, chosen]);

  return (
    <span className={styles.frame}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={still}
        alt=""
        loading={eagerStill ? "eager" : "lazy"}
        decoding="async"
        style={{ objectPosition: focus }}
      />
      <video
        ref={ref}
        className={playing ? styles.playing : undefined}
        src={chosen ? `${chosen}.mp4` : undefined}
        muted
        loop={!onEnded}
        playsInline
        preload="none"
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        onEnded={onEnded}
        style={{ objectPosition: focus }}
      />
    </span>
  );
}
