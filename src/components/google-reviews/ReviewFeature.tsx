import { googleReviews } from "@/content-reviews";
import { GoogleLogo, Stars } from "./Stars";
import styles from "./ReviewFeature.module.css";

export default function ReviewFeature() {
  const [first, ...rest] = googleReviews;

  return (
    <section className={styles.section} aria-label="Google reviews">
      <div className={styles.row}>
        <figure className={styles.big}>
          <Stars />
          <blockquote>{first.quote}</blockquote>
          <figcaption>{first.name}</figcaption>
        </figure>
        <ul className={styles.small}>
          {rest.map((review) => (
            <li key={review.name}>
              <div className={styles.top}>
                <Stars />
                <GoogleLogo />
              </div>
              <blockquote>{review.quote}</blockquote>
              <p>{review.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
