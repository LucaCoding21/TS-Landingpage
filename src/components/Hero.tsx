import Image from "next/image";
import { offer } from "@/content";
import CtaButton from "./CtaButton";
import Underline from "./Underline";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.row}`}>
        <div className={styles.copy}>
          <Image
            className={styles.logo}
            src="/images/logo.png"
            alt="Gravity Transformation"
            width={398}
            height={162}
            sizes="150px"
            loading="eager"
          />

          <h1>
            <span className={styles.script}>Free 6-Week</span>
            <span className={styles.title}>Sculpt</span>
          </h1>

          <p className={styles.lead}>
            <b>
              A <Underline>FREE Home Workout Program</Underline> for{" "}
              <br className={styles.mobileBreak} />
              Women Over 40
              <br />
              <Underline>Shred Stubborn Fat</Underline> WITHOUT any Intense{" "}
              <br className={styles.mobileBreak} />
              Workouts
            </b>
          </p>

          <div className={styles.offer}>
            <p className={styles.offerTitle}>What you get:</p>
            <ul className={styles.offerList}>
              {offer.map((item) => (
                <li key={item.text}>
                  <Image src={item.icon} alt="" width={48} height={48} />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.cta}>
            <CtaButton size="large">Claim your free spot</CtaButton>
          </div>

          <p className={styles.note}>
            **Due to limited coaching capacity, slots are limited**
          </p>
        </div>

        <div className={styles.art}>
          <Image
            src="/images/hero-woman.png"
            alt="Smiling woman flexing her arm"
            width={1000}
            height={958}
            sizes="(max-width: 1110px) 500px, 784px"
            quality={90}
            preload
          />
        </div>
      </div>
    </section>
  );
}
