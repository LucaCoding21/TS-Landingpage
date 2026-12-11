import { googleReviews } from "@/content-reviews";
import { GoogleLogo, Stars } from "./Stars";
import styles from "./ReviewRows.module.css";

export default function ReviewRows() {
  return (
    <section className={styles.section} aria-label="Google reviews">
      <ul className={styles.rows}>
        {googleReviews.map((review) => (
          <li key={review.name}>
            <div>
              <p className={styles.name}>{review.name}</p>
              <Stars />
            </div>
            <blockquote>{review.quote}</blockquote>
            <GoogleLogo className={styles.logo} />
          </li>
        ))}
      </ul>
    </section>
  );
}
