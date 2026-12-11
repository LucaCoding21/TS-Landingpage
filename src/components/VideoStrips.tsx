import StoryPhoto, { type Story } from "./sections/StoryPhoto";
import { storyList } from "./sections/stories";
import VslMarker from "./vsl/VslMarker";
import styles from "./VideoStrips.module.css";

function Strip({
  photos,
  reverse = false,
}: {
  photos: Story[];
  reverse?: boolean;
}) {
  return (
    <div className={styles.strip}>
      <div className={`${styles.track} ${reverse ? styles.reverse : ""}`}>
        {/* Printed four times so the loop has no gap, even on wide screens */}
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0}>
            {photos.map((story) => (
              <li key={story.src}>
                <StoryPhoto story={story} sizes="360px" decorative={copy > 0} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function PhotoStrips() {
  return (
    <div className={styles.photos}>
      <div className={styles.strips}>
        <Strip photos={storyList.slice(0, 5)} />
        <Strip photos={storyList.slice(5)} reverse />
      </div>
    </div>
  );
}

/* Under the hero: a title, the video, then two strips of photos. */
export default function VideoStrips() {
  return (
    <div className={styles.section}>
      <VslMarker />
      <PhotoStrips />
    </div>
  );
}
