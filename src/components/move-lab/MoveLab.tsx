"use client";

import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import styles from "./MoveLab.module.css";

/* Only for choosing the video section. Swap it for the winner before the page
   goes live. The choice lives in the address, like ?videos=2. */
export default function MoveLab({
  sections,
}: {
  sections: { name: string; node: ReactNode }[];
}) {
  const params = useSearchParams();
  const picked = Number(params.get("videos")) - 1;
  const current = sections[picked] ? picked : 0;

  const choose = (i: number) => {
    const next = new URLSearchParams(params);
    next.set("videos", String(i + 1));
    window.history.replaceState(null, "", `?${next}`);
    setTimeout(() =>
      document.getElementById("videos")?.scrollIntoView({ behavior: "smooth" }),
    );
  };

  return (
    <>
      <div id="videos">{sections[current].node}</div>
      <div className={styles.picker} role="group" aria-label="Pick a video design">
        <span>
          Videos
          <small>{sections[current].name}</small>
        </span>
        {sections.map(({ name }, i) => (
          <button
            key={name}
            type="button"
            aria-label={`Design ${i + 1}: ${name}`}
            aria-pressed={i === current}
            onClick={() => choose(i)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </>
  );
}
