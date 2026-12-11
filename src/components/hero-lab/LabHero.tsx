import Image, { getImageProps } from "next/image";
import type { CSSProperties } from "react";
import Logo from "@/components/heroes/Logo";
import { headlines, note, photos, points, type HeroPick } from "@/content-hero";
import { benefitIcons } from "./icons";
import styles from "./LabHero.module.css";

/* A see-through pixel, so phones never download the desktop photo */
const blank =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

/* Her real photo, loaded on desktop only. On phones the hero is hidden and
   PhoneHero shows instead, so the <picture> falls back to the blank pixel. */
function DesktopPhoto() {
  const {
    props: { srcSet, sizes, ...rest },
  } = getImageProps({
    src: "/images/hero/kettlebell-wide.webp",
    alt: photos.kettlebell.alt,
    fill: true,
    sizes: "100vw",
    quality: 90,
  });
  return (
    <picture>
      <source media="(min-width: 981px)" srcSet={srcSet} sizes={sizes} />
      <img {...rest} src={blank} alt={rest.alt} loading="eager" fetchPriority="high" />
    </picture>
  );
}

/* `phoneHidden` hides it on phones, for when a phone draft shows instead */
export default function LabHero({
  layout,
  photo,
  headline,
  phoneHidden,
}: HeroPick & { phoneHidden?: boolean }) {
  const { words, stack, row, kicker, line, offer, lead, cta, ...copy } =
    headlines[headline];
  const person = photos[photo];
  const carded = layout === "gym" || layout === "real";
  const oneLine = layout === "dark" || (layout !== "amber" && row < 4.2);

  const title = (
    <div className={styles.titleBox}>
      <h1
        className={`${styles.title} ${oneLine ? styles.oneLine : ""}`}
        style={{ "--stack": stack, "--row": row } as CSSProperties}
      >
        <span>{words[0]}</span> <span>{words[1]}</span>
      </h1>
    </div>
  );

  return (
    <section
      className={`${styles.hero} ${styles[layout]} ${styles[photo]} ${phoneHidden ? styles.phoneHidden : ""}`}
    >
      <Logo
        color={layout === "dark" ? "white" : "black"}
        className={styles.logo}
      />

      {(layout === "dark" || layout === "gym") && (
        <div className={styles.wall}>
          <Image
            src={`/images/hero/gym-${layout === "dark" ? "dark" : "bright"}.webp`}
            alt=""
            fill
            sizes="100vw"
            loading="eager"
          />
        </div>
      )}

      {/* Her real photo, with the wall made wider for the words */}
      {layout === "real" && (
        <div className={styles.wall}>
          {phoneHidden ? (
            <DesktopPhoto />
          ) : (
            <Image
              src="/images/hero/kettlebell-wide.webp"
              alt={photos.kettlebell.alt}
              fill
              sizes="(max-width: 980px) 180vw, 100vw"
              quality={90}
              preload
            />
          )}
        </div>
      )}

      {!carded && title}

      {layout !== "real" && (
        <div className={styles.person}>
          <Image
            src={`/images/hero/${photo}.webp`}
            alt={person.alt}
            width={person.width}
            height={person.height}
            sizes="(max-width: 980px) 80vw, 50vw"
            quality={90}
            loading="eager"
          />
        </div>
      )}

      <div className={styles.panel}>
        {carded && kicker && <p className={styles.kicker}>{kicker}</p>}
        {carded && title}
        <div className={styles.words}>
          {line && <p className={styles.line}>{line}</p>}
          {offer && (
            <p className={styles.offer}>
              <span>{offer}</span>
            </p>
          )}
          <p className={styles.lead}>{lead}</p>
        </div>
        {layout === "real" ? (
          /* A white card like the phone's, picked 2026-12-11 */
          <div className={styles.perks}>
            <p className={styles.perksTitle}>What you get:</p>
            <ul>
              {points.map((point, i) => (
                <li key={point.title}>
                  <span className={styles.perkIcon}>{benefitIcons[i]}</span>
                  {point.title}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <ul className={styles.list} aria-label="What you get">
            {points.map((point) => (
              <li key={point.title}>
                <b>{point.title}</b>
                <span>{point.detail}</span>
              </li>
            ))}
          </ul>
        )}
        <div className={styles.action}>
          <button type="button" className={styles.cta}>
            {cta}
          </button>
          <p className={styles.note}>{copy.note ?? note}</p>
        </div>
      </div>
    </section>
  );
}
