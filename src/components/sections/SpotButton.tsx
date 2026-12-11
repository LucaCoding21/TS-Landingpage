import styles from "./SpotButton.module.css";

/* Not wired up yet, same as the hero button. */
export default function SpotButton({ dark = false }: { dark?: boolean }) {
  return (
    <button
      type="button"
      className={`${styles.button} ${dark ? styles.dark : ""}`}
    >
      Start my 14 days for $14
    </button>
  );
}
