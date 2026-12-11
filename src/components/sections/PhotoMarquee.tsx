import SpotButton from "./SpotButton";
import StoryPhoto from "./StoryPhoto";
import { storyList } from "./stories";
import styles from "./PhotoMarquee.module.css";

function Row({
  list,
  reverse = false,
}: {
  list: typeof storyList;
  reverse?: boolean;
}) {
  return (
    <div className={styles.row}>
      <div className={`${styles.track} ${reverse ? styles.reverse : ""}`}>
        {/* Printed twice so the loop has no gap */}
        {[false, true].map((copy) => (
          <ul key={String(copy)} aria-hidden={copy}>
            {list.map((story) => (
              <li key={story.src}>
                <StoryPhoto story={story} sizes="420px" decorative={copy} />
                <p>{story.name}</p>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function PhotoMarquee() {
  return (
    <section className={styles.section}>
      <Row list={storyList.slice(0, 5)} />
      <div className={styles.middle}>
        <h2>Will you be next?</h2>
        <div>
          <SpotButton />
          <p>Individual results vary.</p>
        </div>
      </div>
      <Row list={storyList.slice(5)} reverse />
    </section>
  );
}
