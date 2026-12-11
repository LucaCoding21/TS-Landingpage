import SpotButton from "./SpotButton";
import StoryPhoto from "./StoryPhoto";
import { storyList } from "./stories";
import styles from "./PhotoBoard.module.css";

/* Prints stuck to the same gym wall as the hero */
export default function PhotoBoard() {
  return (
    <section className={styles.section}>
      <h2>Success stories and counting…</h2>
      <ul className={styles.board}>
        {storyList.map((story) => (
          <li key={story.src}>
            <StoryPhoto story={story} sizes="(max-width: 800px) 50vw, 22vw" />
            <p>{story.name}</p>
          </li>
        ))}
      </ul>
      <div className={styles.action}>
        <p className={styles.next}>Will you be next?</p>
        <SpotButton />
        <p className={styles.note}>Individual results vary.</p>
      </div>
    </section>
  );
}
