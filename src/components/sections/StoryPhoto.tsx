import Image from "next/image";
import styles from "./StoryPhoto.module.css";

export type Story = { src: string; name: string };

/* Trims the purple name bar off the bottom of each photo.
   The Before and After labels stay. */
export default function StoryPhoto({
  story,
  sizes,
  decorative = false,
}: {
  story: Story;
  sizes: string;
  decorative?: boolean;
}) {
  return (
    <div className={styles.frame}>
      <Image
        src={story.src}
        alt={decorative ? "" : `${story.name} before and after`}
        fill
        sizes={sizes}
        quality={90}
      />
    </div>
  );
}
