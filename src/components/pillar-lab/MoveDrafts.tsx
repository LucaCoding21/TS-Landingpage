import Image from "next/image";
import type { ReactNode } from "react";
import MoveKettlebell from "@/components/comeback/MoveKettlebell";
import { move } from "@/content-comeback";
import BalanceTest from "./BalanceTest";
import Copy from "./Copy";
import styles from "./Drafts.module.css";

const half = "(max-width: 860px) 100vw, 620px";

function Photo() {
  return (
    <div className={`${styles.row} ${styles.flip} ${styles.photoRow}`}>
      <div className={styles.photo}>
        <Image
          src="/images/pillars/hike.webp"
          alt="Smiling woman hiking through the woods with walking poles"
          fill
          sizes="(max-width: 860px) 100vw, 60vw"
          style={{ objectPosition: "88% 30%" }}
        />
      </div>
      <Copy pillar={move} />
    </div>
  );
}

function Labels() {
  return (
    <div className={`${styles.row} ${styles.flip}`}>
      <div className={`${styles.box} ${styles.labels}`}>
        <div className={styles.clip}>
          <Image
            src="/images/people/stretch.webp"
            alt="Woman stretching to one side"
            width={1221}
            height={1751}
            sizes={half}
          />
        </div>
        <svg viewBox="0 0 100 105" aria-hidden="true">
          <path d="M28 42H54V38M28 55.5H66V46.5M28 69H37V74M28 82.5H38" />
          <circle cx="54" cy="38" r="1" />
          <circle cx="66" cy="46.5" r="1" />
          <circle cx="37" cy="74" r="1" />
          <circle cx="38" cy="82.5" r="1" />
        </svg>
        <ul>
          <li>Shoulders</li>
          <li>Neck</li>
          <li>Lower back</li>
          <li>Hips</li>
        </ul>
      </div>
      <Copy pillar={move} />
    </div>
  );
}

function Test() {
  return (
    <div className={`${styles.row} ${styles.flip}`}>
      <div className={styles.stage}>
        <Image
          className={styles.balance}
          src="/images/pillars/balance.webp"
          alt="Woman balancing on one leg"
          width={377}
          height={836}
          sizes="240px"
          quality={90}
        />
        <BalanceTest />
      </div>
      <Copy pillar={move} />
    </div>
  );
}

function Big() {
  return (
    <div className={`${styles.panel} ${styles.soft}`}>
      <Image
        className={styles.twister}
        src="/images/people/twist.webp"
        alt="Woman twisting in a stretch on the floor"
        width={1305}
        height={1796}
        sizes={half}
        quality={90}
      />
      <Copy pillar={move} />
    </div>
  );
}

const moves = [
  { src: "bend", name: "Bend", width: 633, height: 1137, alt: "Woman doing a squat" },
  { src: "reach", name: "Reach", width: 961, height: 1139, alt: "Woman reaching both arms out wide" },
  { src: "floor", name: "Get off the floor", width: 808, height: 1136, alt: "Woman rising from one knee" },
];

function Moves() {
  return (
    <div className={`${styles.row} ${styles.flip}`}>
      <ul className={`${styles.box} ${styles.moves}`}>
        {moves.map(({ src, name, width, height, alt }) => (
          <li key={src} className={styles[src]}>
            <Image
              src={`/images/pillars/${src}.webp`}
              alt={alt}
              width={width}
              height={height}
              sizes="(max-width: 860px) 45vw, 280px"
              quality={90}
            />
            <b>{name}</b>
          </li>
        ))}
      </ul>
      <Copy pillar={move} />
    </div>
  );
}

export const moveDrafts: { name: string; node: ReactNode }[] = [
  { name: "Kettlebell 40+", node: <MoveKettlebell /> },
  { name: "Hiking photo", node: <Photo /> },
  { name: "Stiff spots", node: <Labels /> },
  { name: "Balance test", node: <Test /> },
  { name: "Big letters", node: <Big /> },
  { name: "Three moves", node: <Moves /> },
];
