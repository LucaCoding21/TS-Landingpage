import VslPlayer from "@/components/sections/VslPlayer";
import { videoTitle } from "@/content-video";
import styles from "./VslMarker.module.css";

export default function VslMarker() {
  return (
    <section className={styles.section}>
      <h2>
        {videoTitle.start}{" "}
        <mark>
          {videoTitle.end}
          {/* Starts at the last word and points down to the video */}
          <svg className={styles.arrow} viewBox="0 0 90 95" aria-hidden="true">
            <path d="M4 10C56 0 82 42 36 84M42 62L36 84L59 80" />
          </svg>
        </mark>
      </h2>
      <div className={styles.video}>
        <VslPlayer />
      </div>
    </section>
  );
}
