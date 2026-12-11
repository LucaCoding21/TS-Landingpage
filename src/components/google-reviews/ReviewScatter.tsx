import { reviewCards } from "@/content-reviews";
import { GoogleLogo, Stars } from "./Stars";
import styles from "./ReviewScatter.module.css";

export default function ReviewScatter() {
  return (
    <section className={styles.section} aria-label="Google reviews">
      <div className={styles.bar}>
        <div>
          <GoogleLogo className={styles.barLogo} />
          <p className={styles.rated}>Rated 5 stars on Google</p>
        </div>
        <div>
          <Stars className={styles.barStars} />
          <p>30+ reviews</p>
        </div>
      </div>

      <ul className={styles.cards}>
        {reviewCards.map((review) => (
          <li key={review.name} className={styles.card}>
            <div className={styles.person}>
              <span
                className={styles.avatar}
                style={{ background: review.color }}
                aria-hidden="true"
              >
                {review.name[0]}
                {review.localGuide && (
                  <span className={styles.badge}>
                    <svg viewBox="0 0 24 24">
                      <path
                        fill="#fff"
                        d="M12 3l2.6 6.4L21 12l-6.4 2.6L12 21l-2.6-6.4L3 12l6.4-2.6z"
                      />
                    </svg>
                  </span>
                )}
              </span>
              <div>
                <p className={styles.name}>{review.name}</p>
                <p className={styles.meta}>{review.meta}</p>
              </div>
              <GoogleLogo className={styles.google} />
            </div>
            <div className={styles.rating}>
              <Stars className={styles.stars} />
              <span>{review.date}</span>
            </div>
            <blockquote className={styles.body}>{review.body}</blockquote>
          </li>
        ))}
      </ul>
    </section>
  );
}
