import Image from "next/image";
import SpotButton from "@/components/sections/SpotButton";
import { coach } from "@/content-coach";
import styles from "./Coach.module.css";

export type CoachId = "1" | "2" | "3";

export const coachDrafts: { id: CoachId; name: string; detail: string }[] = [
  { id: "1", name: "Layered photo", detail: "Matches the three pillars" },
  { id: "2", name: "Half and half", detail: "Photo fills the left side" },
  { id: "3", name: "Dark card", detail: "Cutout, like your hero" },
];

export default function Coach({ id }: { id: CoachId }) {
  if (id === "1") return <Layered />;
  if (id === "2") return <Half />;
  return <Card />;
}

function Copy({ quote = false }: { quote?: boolean }) {
  return (
    <div className={styles.copy}>
      <h2>
        {coach.before} <em>{coach.name}</em>
        {coach.after}
      </h2>
      {coach.text.map((text) => (
        <p key={text}>{text}</p>
      ))}
      {quote && <Quote />}
      <SpotButton />
    </div>
  );
}

function Quote() {
  return (
    <blockquote className={styles.quote}>
      <p>“{coach.quote}”</p>
      <footer>{coach.name}</footer>
    </blockquote>
  );
}

const alt = "Rithik smiling in the gym";

function Layered() {
  return (
    <section className={`${styles.section} ${styles.layered}`}>
      <div className={styles.inner}>
        <div className={styles.collage}>
          <div className={styles.back} />
          <Image
            className={styles.photo}
            src="/images/coach/rithik.webp"
            alt={alt}
            width={928}
            height={1152}
            sizes="(max-width: 860px) 80vw, 440px"
            quality={90}
          />
          <Quote />
        </div>
        <Copy />
      </div>
    </section>
  );
}

function Half() {
  return (
    <section className={`${styles.section} ${styles.half}`}>
      <div className={styles.side}>
        <Image
          src="/images/coach/rithik.webp"
          alt={alt}
          fill
          sizes="(max-width: 860px) 100vw, 50vw"
          quality={90}
        />
      </div>
      <Copy quote />
    </section>
  );
}

function Card() {
  return (
    <section className={`${styles.section} ${styles.card}`}>
      <div className={styles.panel}>
        <Copy />
        <Image
          className={styles.cutout}
          src="/images/coach/rithik-cutout.webp"
          alt={alt}
          width={626}
          height={952}
          sizes="(max-width: 860px) 80vw, 480px"
          quality={90}
        />
      </div>
    </section>
  );
}
