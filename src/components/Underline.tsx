import type { ReactNode } from "react";
import styles from "./Underline.module.css";

/* Purple text with the hand-drawn underline. `script` switches to the brush font. */
export default function Underline({
  children,
  script = false,
}: {
  children: ReactNode;
  script?: boolean;
}) {
  return (
    <span className={`${styles.underline} ${script ? styles.script : ""}`}>
      {children}
    </span>
  );
}
