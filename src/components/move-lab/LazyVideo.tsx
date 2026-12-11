"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";

const phone = "(max-width: 860px)";

/* A silent clip that only downloads once it comes near the screen, and only
   plays while it's on it. Phones get the smaller copy when there is one.
   `file` and `phoneFile` are paths without the extension; each has a .mp4
   and a .jpg of its first frame. */
export default function LazyVideo({
  file,
  phoneFile,
  poster,
  active = true,
  onEnded,
  style,
}: {
  file: string;
  phoneFile?: string;
  /* Shown right away instead of waiting until the clip is near */
  poster?: string;
  active?: boolean;
  /* Plays once and calls this, instead of looping */
  onEnded?: () => void;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [chosen, setChosen] = useState<string | null>(null);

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
    <video
      ref={ref}
      src={chosen ? `${chosen}.mp4` : undefined}
      poster={poster ?? (chosen ? `${chosen}.jpg` : undefined)}
      muted
      loop={!onEnded}
      playsInline
      preload="none"
      aria-hidden="true"
      onEnded={onEnded}
      style={style}
    />
  );
}
