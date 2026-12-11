import SpotButton from "./SpotButton";
import StoryPhoto from "./StoryPhoto";
import { storyList } from "./stories";
import styles from "./PhotoNext.module.css";

/* Nine photos plus one empty tile that belongs to the visitor */
export default function PhotoNext() {
  return (
    <section className={styles.section}>
      <h2>Success stories and counting…</h2>
      <ul className={styles.grid}>
        {storyList.map((story) => (
          <li key={story.src}>
            <StoryPhoto story={story} sizes="(max-width: 900px) 50vw, 20vw" />
            <p>{story.name}</p>
          </li>
        ))}
        <li className={styles.next}>
          <div>
            <h3>Will you be next?</h3>
            <SpotButton dark />
          </div>
        </li>
      </ul>
      <p className={styles.note}>Individual results vary.</p>
    </section>
  );
}
