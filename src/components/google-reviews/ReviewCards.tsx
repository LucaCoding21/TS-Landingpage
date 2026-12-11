import { googleReviews } from "@/content-reviews";
import { GoogleLogo, Stars } from "./Stars";
import styles from "./ReviewCards.module.css";

export default function ReviewCards() {
  return (
    <section className={styles.section} aria-label="Google reviews">
      <ul className={styles.cards}>
        {googleReviews.map((review) => (
          <li key={review.name}>
            <div className={styles.top}>
              <Stars />
              <GoogleLogo />
            </div>
            <blockquote>{review.quote}</blockquote>
            <p className={styles.name}>{review.name}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
