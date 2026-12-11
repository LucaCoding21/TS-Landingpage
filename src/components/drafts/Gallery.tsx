import { stories } from "@/content";
import StoryPhoto from "@/components/sections/StoryPhoto";
import VslPlayer from "@/components/sections/VslPlayer";
import styles from "./Gallery.module.css";

export default function Gallery() {
  return (
    <section className={styles.section} aria-label="Video and member photos">
      <div className={styles.video}>
        <VslPlayer />
      </div>
      <div className={styles.photos}>
        {stories.map((column, i) => (
          <div key={i} className={styles.column}>
            {column.map((story) => (
              <div key={story.src} className={styles.photo}>
                <StoryPhoto story={story} sizes="(max-width: 700px) 50vw, 360px" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
