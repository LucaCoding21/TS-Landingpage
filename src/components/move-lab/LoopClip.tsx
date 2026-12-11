"use client";

import LazyVideo from "./LazyVideo";

/* A silent training clip that only loads and plays while it's on screen.
   Phones get the smaller copy in /videos/move/sm. Its first frame loads
   right away, so a card never slides in blank. */
export default function LoopClip({
  name,
  active = true,
  onEnded,
}: {
  name: string;
  active?: boolean;
  /* Plays once and calls this, instead of looping */
  onEnded?: () => void;
}) {
  return (
    <LazyVideo
      file={`/videos/move/${name}`}
      phoneFile={`/videos/move/sm/${name}`}
      still={`/videos/move/sm/${name}.jpg`}
      eagerStill
      active={active}
      onEnded={onEnded}
    />
  );
}
