import StoryPhoto from "@/components/sections/StoryPhoto";
import VslPlayer from "@/components/sections/VslPlayer";
import { storyList } from "@/components/sections/stories";
import styles from "./SideBySide.module.css";

export default function SideBySide() {
  return (
    <section className={styles.section} aria-label="Video and member photos">
      <div className={styles.row}>
        <div className={styles.video}>
          <VslPlayer />
        </div>
        <ul className={styles.photos}>
          {storyList.map((story) => (
            <li key={story.src}>
              <StoryPhoto story={story} sizes="(max-width: 900px) 70vw, 180px" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
