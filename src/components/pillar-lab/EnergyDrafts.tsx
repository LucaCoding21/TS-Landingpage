import Image from "next/image";
import type { ReactNode } from "react";
import EnergyVideo from "@/components/comeback/EnergyVideo";
import { energy } from "@/content-comeback";
import Copy from "./Copy";
import EnergyPicker from "./EnergyPicker";
import styles from "./Drafts.module.css";

const half = "(max-width: 860px) 100vw, 620px";

function Photo() {
  return (
    <div className={`${styles.row} ${styles.photoRow}`}>
      <div className={styles.photo}>
        <Image
          src="/images/pillars/couple.webp"
          alt="Smiling couple in their fifties taking a photo of themselves on a beach trip"
          fill
          sizes="(max-width: 860px) 100vw, 60vw"
          style={{ objectPosition: "42% 50%" }}
        />
      </div>
      <Copy pillar={energy} />
    </div>
  );
}

function Battery() {
  return (
    <div className={styles.row}>
      <div className={`${styles.box} ${styles.charge}`}>
        <div className={styles.battery} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className={styles.clip}>
          <Image
            src="/images/pillars/woman.webp"
            alt="Smiling woman at the gym"
            width={877}
            height={1887}
            sizes={half}
          />
        </div>
      </div>
      <Copy pillar={energy} />
    </div>
  );
}

function Picker() {
  return (
    <div className={styles.row}>
      <div className={styles.stage}>
        <Image
          className={styles.coach}
          src="/images/coach/rithik-cutout.webp"
          alt="Rithik, your coach"
          width={626}
          height={952}
          sizes="320px"
        />
        <EnergyPicker />
      </div>
      <Copy pillar={energy} />
    </div>
  );
}

function Big() {
  return (
    <div className={`${styles.panel} ${styles.bright}`}>
      <Copy pillar={energy} />
      <Image
        className={styles.runner}
        src="/images/hero/man.webp"
        alt="Man in his forties leaning into a sprint"
        width={631}
        height={730}
        sizes={half}
        quality={90}
      />
    </div>
  );
}

const day = [
  { src: "morning", time: "7 am", focus: "46% 30%", alt: "Woman stretching as she wakes up in bed" },
  { src: "drive", time: "Noon", focus: "78% 30%", alt: "Smiling woman driving with the top down" },
  { src: "beach", time: "7 pm", focus: "50% 40%", alt: "Couple walking on the beach at sunset" },
];

function Day() {
  return (
    <div className={styles.row}>
      <ul className={styles.day}>
        {day.map(({ src, time, focus, alt }) => (
          <li key={src}>
            <Image
              src={`/images/pillars/${src}.webp`}
              alt={alt}
              fill
              sizes="(max-width: 860px) 60vw, 360px"
              style={{ objectPosition: focus }}
            />
            <b>{time}</b>
          </li>
        ))}
      </ul>
      <Copy pillar={energy} />
    </div>
  );
}

export const energyDrafts: { name: string; node: ReactNode }[] = [
  { name: "Coaching montage", node: <EnergyVideo /> },
  { name: "Vacation photo", node: <Photo /> },
  { name: "Battery", node: <Battery /> },
  { name: "Energy check", node: <Picker /> },
  { name: "Big letters", node: <Big /> },
  { name: "All day", node: <Day /> },
];
