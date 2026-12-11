import VslPlayer from "@/components/sections/VslPlayer";
import { videoTitle } from "@/content-video";
import styles from "./VslNotes.module.css";

const notes = [
  { big: "6 people", text: "per class, so you actually get coached" },
  { big: "3 tests", text: "before you start: body scan, fitness and movement" },
  { big: "0 guessing", text: "If your numbers don’t improve, we fix the plan" },
];

export default function VslNotes() {
  return (
    <section className={styles.section}>
      <h2>
        {videoTitle.start} {videoTitle.end}
      </h2>
      <div className={styles.stage}>
        <div className={styles.video}>
          <VslPlayer />
        </div>
        <ul>
          {notes.map((note) => (
            <li key={note.big}>
              <b>{note.big}</b>
              {note.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
