"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  headlines,
  layouts,
  photos,
  versions,
  type HeroPick,
} from "@/content-hero";
import LabHero from "./LabHero";
import styles from "./HeroLab.module.css";

const rows = [
  { key: "layout", title: "Layout", names: layouts },
  {
    key: "photo",
    title: "Photo",
    names: Object.fromEntries(
      Object.entries(photos).map(([id, { name }]) => [id, name]),
    ),
  },
  {
    key: "headline",
    title: "Headline",
    names: Object.fromEntries(
      Object.entries(headlines).map(([id, { name }]) => [id, name]),
    ),
  },
] as const;

const toText = ({ layout, photo, headline }: HeroPick) =>
  `${layout}-${photo}-${headline}`;

function fromText(text: string | null): HeroPick {
  const [layout = "", photo = "", headline = ""] = text?.split("-") ?? [];
  if (layout in layouts && photo in photos && headline in headlines) {
    return { layout, photo, headline } as HeroPick;
  }
  return versions[0];
}

/* The real photo is only of the kettlebell woman, so the two go together */
function mix(pick: HeroPick, key: string, id: string): HeroPick {
  const next = { ...pick, [key]: id } as HeroPick;
  if (next.layout !== "real" || next.photo === "kettlebell") return next;
  return key === "photo"
    ? { ...next, layout: "gym" }
    : { ...next, photo: "kettlebell" };
}

/* Only for choosing a hero. Swap it for the winner before the page goes live.
   The choice lives in the address, so a reload or a shared link keeps it. */
export default function HeroLab() {
  const pick = fromText(useSearchParams().get("hero"));
  const [mixing, setMixing] = useState(false);
  const current = versions.findIndex((v) => toText(v) === toText(pick));

  const choose = (next: HeroPick) =>
    window.history.replaceState(null, "", `?hero=${toText(next)}`);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (!step) return;
      const next = (Math.max(current, 0) + step + versions.length) % versions.length;
      choose(versions[next]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current]);

  return (
    <>
      <LabHero {...pick} />

      <div className={styles.picker} role="group" aria-label="Pick a hero">
        {mixing && (
          <div className={styles.mix}>
            {rows.map(({ key, title, names }) => (
              <div key={key} className={styles.row}>
                <p>{title}</p>
                <div>
                  {Object.entries(names).map(([id, name]) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={pick[key] === id}
                      onClick={() => choose(mix(pick, key, id))}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        <div className={styles.bar}>
          <span>Hero</span>
          {versions.map((version, i) => (
            <button
              key={toText(version)}
              type="button"
              aria-label={`Hero ${i + 1}`}
              aria-pressed={current === i}
              onClick={() => choose(version)}
            >
              {i + 1}
            </button>
          ))}
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={mixing}
            onClick={() => setMixing(!mixing)}
          >
            {mixing ? "Close" : "Mix"}
          </button>
        </div>
      </div>
    </>
  );
}
