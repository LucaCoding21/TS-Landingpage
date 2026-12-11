import VslPlayer from "@/components/sections/VslPlayer";
import { videoTitle } from "@/content-video";
import styles from "./VslBigType.module.css";

/* The last words of the title sit behind the video, like the hero */
export default function VslBigType() {
  return (
    <section className={styles.section}>
      <h2>
        {videoTitle.start} <span>{videoTitle.end}</span>
      </h2>
      <div className={styles.video}>
        <VslPlayer />
      </div>
    </section>
  );
}
