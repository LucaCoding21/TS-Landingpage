import type { ReactNode } from "react";
import styles from "./CtaButton.module.css";

/* Not wired up yet: add an onClick, or swap the <button> for a <Link>. */
export default function CtaButton({
  children,
  size = "medium",
}: {
  children: ReactNode;
  size?: "medium" | "large";
}) {
  return (
    <button
      type="button"
      className={`${styles.button} ${size === "large" ? styles.large : ""}`}
    >
      {children}
    </button>
  );
}
