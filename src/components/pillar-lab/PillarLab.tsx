"use client";

import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import Comeback from "@/components/comeback/Comeback";
import styles from "./PillarLab.module.css";

type Draft = { name: string; node: ReactNode };

/* Only for choosing pillars 1 and 2. Swap it for the winners before the page
   goes live. The choice lives in the address, like ?p1=2&p2=4. */
export default function PillarLab({
  first,
  second,
  third,
}: {
  first: Draft[];
  second: Draft[];
  third: ReactNode;
}) {
  const params = useSearchParams();
  const groups = [
    { key: "p1", title: "Pillar 1", slot: "pillar-1", drafts: first },
    { key: "p2", title: "Pillar 2", slot: "pillar-2", drafts: second },
  ].map((group) => {
    const picked = Number(params.get(group.key)) - 1;
    return { ...group, picked: group.drafts[picked] ? picked : 0 };
  });

  const choose = (key: string, slot: string, i: number) => {
    const next = new URLSearchParams(params);
    next.set(key, String(i + 1));
    window.history.replaceState(null, "", `?${next}`);
    setTimeout(() =>
      document.getElementById(slot)?.scrollIntoView({ behavior: "smooth" }),
    );
  };

  return (
    <>
      <Comeback
        first={first[groups[0].picked].node}
        second={second[groups[1].picked].node}
        third={third}
      />

      <div className={styles.picker}>
        {groups.map(({ key, title, slot, drafts, picked }) => (
          <div key={key} className={styles.group} role="group" aria-label={title}>
            <span>
              {title}
              <small>{drafts[picked].name}</small>
            </span>
            {drafts.map(({ name }, i) => (
              <button
                key={name}
                type="button"
                aria-label={`${title}, draft ${i + 1}: ${name}`}
                aria-pressed={i === picked}
                onClick={() => choose(key, slot, i)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
