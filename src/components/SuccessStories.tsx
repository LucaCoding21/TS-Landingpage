import Image from "next/image";
import { stories } from "@/content";
import CtaButton from "./CtaButton";
import styles from "./SuccessStories.module.css";

export default function SuccessStories() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.intro}>
          <h2 className={styles.title}>
            Success Stories and Counting…Will You Be Next?
          </h2>
        </div>

        <div className={styles.grid}>
          {stories.map((column, i) => (
            <div key={i} className={styles.column}>
              {column.map((story) => (
                <Image
                  key={story.src}
                  src={story.src}
                  alt={`${story.name} before and after`}
                  width={1004}
                  height={1004}
                  sizes="(max-width: 770px) 100vw, 377px"
                  quality={90}
                />
              ))}
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <CtaButton>Claim your spot</CtaButton>
        </div>
      </div>
    </section>
  );
}
