import Image from "next/image";
import { testimonials } from "@/content";
import Underline from "./Underline";
import styles from "./Testimonials.module.css";

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className="container">
        <p className={`scriptLabel ${styles.label}`}>Testimonials</p>
        <h2 className={`headline headlineLight ${styles.title}`}>
          What Other <Underline script>woman</Underline> Have To Say
        </h2>

        <div className={styles.grid}>
          {testimonials.map((column, i) => (
            <div key={i} className={styles.column}>
              {column.map((item) => (
                <Image
                  key={item.src}
                  src={item.src}
                  alt={`Facebook post from ${item.name}`}
                  width={1152}
                  height={988}
                  sizes="(max-width: 770px) 100vw, 407px"
                  quality={90}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
