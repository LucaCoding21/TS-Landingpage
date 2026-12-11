import type { ReactNode } from "react";
import Link from "next/link";
import styles from "./ReviewList.module.css";

/* Review page: every option stacked, with a jump menu on top. */
export default function ReviewList({
  path,
  linkText,
  hash = "",
  items,
}: {
  path: string;
  linkText: string;
  /* Where on the page the link should land, such as "#pillars" */
  hash?: string;
  items: { id: string; name: string; detail: string; node: ReactNode }[];
}) {
  return (
    <main>
      <nav className={styles.nav} aria-label="Options">
        {items.map(({ id, name }) => (
          <a key={id} href={`#option-${id}`}>
            {id}. {name}
          </a>
        ))}
      </nav>
      {items.map(({ id, name, detail, node }) => (
        <div key={id} id={`option-${id}`} className={styles.option}>
          <div className={styles.label}>
            <p>
              <b>
                {id}. {name}
              </b>{" "}
              {detail}
            </p>
            <Link href={`${path}/${id}${hash}`}>{linkText}</Link>
          </div>
          {node}
        </div>
      ))}
    </main>
  );
}
