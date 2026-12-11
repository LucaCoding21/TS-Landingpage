import Image from "next/image";
import { nutritionPlan, support } from "@/content";
import CheckIcon from "./CheckIcon";
import CtaButton from "./CtaButton";
import Underline from "./Underline";
import styles from "./Pillars.module.css";

export default function Pillars() {
  return (
    <section className="container">
      <h2 className={`headline ${styles.intro}`}>
        Here’s How Our <Underline script>Free 6 Week</Underline> Sculpt Will
        Transform You…
      </h2>

      {/* Pillar 1 */}
      <div className={`${styles.pillar} ${styles.nutrition}`}>
        <div className={styles.copy}>
          <p className={`scriptLabel ${styles.label}`}>Pillar #1</p>
          <h3 className={`headline ${styles.title}`}>
            Simple, Healthy, Delicious Nutrition For Busy Women:
          </h3>
          <div className={styles.divider} />
          <p>
            When it comes to health, diet is everything. But that doesn’t mean
            you have deprive yourself or spend hours preparing food. You’ll get
            everything you need to whip up meals you’ll love in minutes while
            still having the flexibility to still indulge in your favorite
            foods.
          </p>
          <p className={styles.listTitle}>
            <b>Our nutrition plan includes:</b>
          </p>
          <ul className={styles.list}>
            {nutritionPlan.map((item) => (
              <li key={item}>
                <CheckIcon className={styles.check} />
                {item}
              </li>
            ))}
          </ul>
          <div className={styles.cta}>
            <CtaButton>
              yes! i want a sustainable nutrition program to shed lbs
            </CtaButton>
          </div>
        </div>
        <div className={styles.art}>
          <Image
            src="/images/pillar-nutrition.png"
            alt="Nutrition guide with meal bowls and before and after photos"
            width={2211}
            height={1658}
            sizes="(max-width: 1110px) 100vw, 794px"
            quality={90}
          />
        </div>
      </div>

      {/* Pillar 2 */}
      <div className={`${styles.pillar} ${styles.workouts}`}>
        <div className={styles.copy}>
          <p className={`scriptLabel ${styles.label}`}>Pillar #2</p>
          <h3 className={`headline ${styles.title}`}>
            Joint-Friendly, 30 Min Workouts Specialized For Women 40+
          </h3>
          <div className={styles.divider} />
          <p>
            Our workouts are designed for busy women. You’ll only have to
            exercise three times for around 30 minutes per week. Plus, we have
            dozens of home routines you want to avoid the gym.
            <br />
            <br />
            &nbsp; And if you have an injury or can’t do specific exercises? No
            problem. With over 10 years of experience as trainers, we’ll have a
            modification that you can do without any discomfort while still
            moving you toward your goals.
          </p>
          <div className={styles.cta}>
            <CtaButton>
              sign up for a workout program made for women 40+
            </CtaButton>
          </div>
        </div>
        <div className={styles.art}>
          <Image
            src="/images/pillar-workouts.png"
            alt="Woman lifting a pair of green dumbbells"
            width={1000}
            height={1011}
            sizes="(max-width: 1110px) 100vw, 815px"
            quality={90}
          />
        </div>
      </div>

      {/* Pillar 3 */}
      <div className={styles.support}>
        <p className={`scriptLabel ${styles.label}`}>Pillar #3</p>
        <h3 className={`headline ${styles.title}`}>
          A Support System To Keep You From
          <br />
          Falling Off The Wagon
        </h3>
        <p className={styles.supportText}>
          We’ve all been there—excited to shed those stubborn extra pounds. But
          little by little, life gets in the way. You miss a workout here. Maybe
          another one there. You go for a quick, easy, and unhealthy meal because
          you’re short on time. And before you know it, life has completely
          derailed your goals.
          <br />
          <br />
          As a busy woman juggling the responsibilities of being a mother,
          spouse, and having a career, we want you to know it’s not your fault.
        </p>
      </div>

      <div className={styles.cards}>
        {support.map((card) => (
          <div key={card.text} className={styles.card}>
            <Image
              src={card.icon}
              alt=""
              width={card.width}
              height={card.height}
              sizes="80px"
            />
            <p>{card.text}</p>
          </div>
        ))}
      </div>

      <div className={styles.cardsCta}>
        <CtaButton>yes! i want a support system to lose weight</CtaButton>
      </div>
    </section>
  );
}
