import SpotButton from "./SpotButton";
import StoryPhoto from "./StoryPhoto";
import { storyList } from "./stories";
import styles from "./PhotoGrid.module.css";

export default function PhotoGrid() {
  return (
    <section className={styles.section}>
      <h2>
        Success stories and counting… <span>Will you be next?</span>
      </h2>
      <ul className={styles.grid}>
        {storyList.map((story) => (
          <li key={story.src}>
            <StoryPhoto story={story} sizes="(max-width: 700px) 100vw, 33vw" />
            <p>{story.name}</p>
          </li>
        ))}
      </ul>
      <div className={styles.action}>
        <SpotButton />
        <p>Individual results vary.</p>
      </div>
    </section>
  );
}
