import ReviewList from "@/components/ReviewList";
import { heroes } from "@/components/heroes";

export default function HeroesPage() {
  return (
    <ReviewList
      path="/heroes"
      linkText="Open on its own"
      items={heroes.map(({ id, name, angle, Hero }) => ({
        id,
        name,
        detail: `Angle: ${angle}`,
        node: <Hero />,
      }))}
    />
  );
}
