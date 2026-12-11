import { googleReviews } from "@/content-reviews";
import { GoogleLogo, Stars } from "./Stars";
import styles from "./ReviewBig.module.css";

export default function ReviewBig() {
  return (
    <section className={styles.section} aria-label="Google reviews">
      <ul className={styles.list}>
        {googleReviews.map((review) => (
          <li key={review.name}>
            <blockquote>{review.short}</blockquote>
            <p>
              <span>{review.name}</span>
              <Stars />
              <GoogleLogo className={styles.logo} />
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
