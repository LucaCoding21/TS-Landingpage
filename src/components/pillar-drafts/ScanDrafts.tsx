import Image from "next/image";
import type { ReactNode } from "react";
import BodyScan from "@/components/pillars/BodyScan";
import BodyAge from "./BodyAge";
import styles from "./ScanDrafts.module.css";

function Obj({
  name,
  className,
  size = 500,
  dir = "objects",
}: {
  name: string;
  className?: string;
  size?: number;
  dir?: string;
}) {
  return (
    // Sizes come from the stylesheet, so the numbers here only set sharpness
    <Image
      className={className}
      src={`/images/${dir}/${name}.webp`}
      alt=""
      width={size}
      height={size}
      sizes={`(max-width: 860px) 90vw, ${size}px`}
      quality={90}
    />
  );
}

const box = (name: string, children: ReactNode) => (
  <div className={`${styles.box} ${styles[name]}`} aria-hidden="true">
    {children}
  </div>
);

const engine = box(
  "engine",
  <>
    <Obj name="engine" size={900} />
    <ul>
      <li>Achy back</li>
      <li>Stubborn fat</li>
      <li>Out of breath on the stairs</li>
    </ul>
  </>,
);

const bodies = [
  { age: 40, fat: 45, muscle: 135 },
  { age: 55, fat: 57, muscle: 123 },
];

const weight = box(
  "weight",
  <>
    {bodies.map(({ age, fat, muscle }) => (
      <div key={age} className={styles.person}>
        <div className={styles.scale}>
          <Obj name="scale" />
          <b>187</b>
        </div>
        <p>At {age}</p>
        <div className={styles.bar} style={{ gridTemplateColumns: `${fat}fr ${muscle}fr` }}>
          <i />
          <i />
        </div>
        <ul>
          <li>
            <b>{fat} lb</b> fat
          </li>
          <li>
            <b>{muscle} lb</b> muscle
          </li>
        </ul>
      </div>
    ))}
    <span className={styles.equals}>Same weight</span>
    <small>Example</small>
  </>,
);

const safety = box(
  "safety",
  <>
    <div className={styles.panel} />
    <Obj name="man" dir="men" className={styles.man} size={900} />
    <svg className={styles.lines} viewBox="0 0 100 106">
      <path d="M72 23L51 45M20 37L27 56M86 42L80 51M22 86L38 73" />
      <g>
        <circle cx="51" cy="45" r="1.5" />
        <circle cx="27" cy="56" r="1.5" />
        <circle cx="80" cy="51" r="1.5" />
        <circle cx="38" cy="73" r="1.5" />
      </g>
    </svg>
    <span style={{ top: "18%", right: "4%" }}>Heart and lungs</span>
    <span style={{ top: "31%", left: "3%" }}>Muscle</span>
    <span style={{ top: "36%", right: "2%" }}>Bones</span>
    <span style={{ top: "80%", left: "5%" }}>Body fat</span>
  </>,
);

const value = box(
  "value",
  <>
    <div className={styles.row}>
      <Obj name="tape" />
      <p>
        <b>DEXA scan</b>
        Body fat, muscle and bone
      </p>
      <s>$225</s>
    </div>
    <div className={styles.row}>
      <Obj name="heart" />
      <p>
        <b>VO2 max test</b>
        Heart and lung fitness
      </p>
      <s>$378</s>
    </div>
    <div className={styles.total}>
      <p>Your price</p>
      <strong>Free</strong>
    </div>
  </>,
);

const clipboard = box(
  "clipboard",
  <>
    <div className={styles.sheet} />
    <div className={styles.board}>
      <Obj name="clipboard" size={700} />
      <div className={styles.paper}>
        <b>Your body scan</b>
        {["Body fat", "Muscle", "Bone density"].map((item) => (
          <div key={item}>
            <span>{item}</span>
            <i />
            <i />
          </div>
        ))}
      </div>
    </div>
    <Obj name="tape" className={styles.o1} />
    <Obj name="apple" className={styles.o2} />
    <Obj name="steth" className={styles.o3} size={700} />
  </>,
);

const cake = box(
  "cake",
  <>
    <div className={styles.sheet} />
    <div className={styles.cakeWrap}>
      <Obj name="cake" size={800} />
      <b>52!</b>
    </div>
    <div className={styles.tag}>
      <p>Your body says</p>
      <b>??</b>
    </div>
  </>,
);

const envelope = box(
  "envelope",
  <>
    <div className={styles.sheet} />
    <div className={styles.letter}>
      <Obj name="envelope" size={900} />
      <div>
        <p>Your body’s real age</p>
        <b>47</b>
      </div>
    </div>
    <Obj name="heart" className={styles.o1} />
    <Obj name="tape" className={styles.o2} />
  </>,
);

const answers = box(
  "answers",
  <>
    {[
      { name: "tape", text: "How much of you is fat" },
      { name: "mem3", text: "How much muscle you have" },
      { name: "heart", text: "How fit your heart is" },
      { name: "cake", text: "How old your body is" },
    ].map(({ name, text }) => (
      <div key={name}>
        <Obj name={name} className={styles[name]} />
        <p>{text}</p>
      </div>
    ))}
  </>,
);

const magnify = box(
  "magnify",
  <>
    <div className={styles.panel} />
    <Obj name="man-gray" className={styles.man} size={900} />
    <div className={styles.lens}>
      <BodyScan />
    </div>
    <div className={styles.handle} />
  </>,
);

export const scanArts: Record<string, ReactNode> = {
  "1": <BodyAge />,
  "2": engine,
  "3": weight,
  "4": safety,
  "5": value,
  "6": clipboard,
  "7": cake,
  "8": envelope,
  "9": answers,
  "10": magnify,
};
