import Image from "next/image";
import body from "@/components/body-check/BodyCheck.module.css";
import Copy from "@/components/pillar-lab/Copy";
import styles from "@/components/pillar-lab/Drafts.module.css";
import { move } from "@/content-comeback";

/* Pillar 2. The old pillar 1 design, with spots to loosen up instead of the scan */
export default function MoveKettlebell() {
  return (
    <div className={`${styles.row} ${styles.flip} ${styles.wordsFirst}`}>
      <div className={`${body.box} ${body.bold}`}>
        <b aria-hidden="true">35+</b>
        <div className={body.frame}>
          <Image
            className={body.person}
            src="/images/people/kettlebell.webp"
            alt="Older man lifting a kettlebell"
            width={977}
            height={1872}
            sizes="(max-width: 860px) 100vw, 620px"
            quality={90}
          />
        </div>
        <svg className={body.lines} viewBox="0 0 100 110" aria-hidden="true">
          <path d="M34 66H51V53M34 76.4H68V51M34 86.8H59M34 97.2H47" />
          <circle cx="51" cy="53" r="1.5" />
          <circle cx="68" cy="51" r="1.5" />
          <circle cx="59" cy="86.8" r="1.5" />
          <circle cx="47" cy="97.2" r="1.5" />
        </svg>
        <ul>
          <li>Shoulders</li>
          <li>Neck</li>
          <li>Core</li>
          <li>Hips</li>
        </ul>
      </div>
      <Copy pillar={move} bold />
    </div>
  );
}
