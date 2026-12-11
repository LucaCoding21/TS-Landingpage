import Image from "next/image";
import { reviewCount, reviews, type Review } from "@/content";
import styles from "./Reviews.module.css";

function ReviewCard({ review }: { review: Review }) {
  return (
    <article className={styles.card}>
      <div className={styles.meta}>
        <Image
          src="/images/icons/stars-5.png"
          alt="5 out of 5 stars"
          width={334}
          height={62}
          sizes="150px"
        />
        <span>{review.date}</span>
      </div>
      <h3 className={styles.title}>{review.title}</h3>
      {review.body && <p className={styles.body}>{review.body}</p>}
      <p className={styles.name}>{review.name}</p>
    </article>
  );
}

export default function Reviews() {
  return (
    <section className="container">
      <div className={`${styles.row} ${styles.three}`}>
        <div className={`${styles.card} ${styles.rating}`}>
          <h2>Excellent</h2>
          <Image
            src="/images/icons/stars-4-5.png"
            alt="4.5 out of 5 stars"
            width={503}
            height={96}
            sizes="200px"
          />
          <p>
            Based on <b>{reviewCount}</b>
          </p>
        </div>
        {reviews.slice(0, 2).map((review) => (
          <ReviewCard key={review.title} review={review} />
        ))}
      </div>

      <div className={`${styles.row} ${styles.two}`}>
        {reviews.slice(2).map((review) => (
          <ReviewCard key={review.title} review={review} />
        ))}
      </div>
    </section>
  );
}
