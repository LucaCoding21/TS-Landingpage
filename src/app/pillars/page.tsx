import ReviewList from "@/components/ReviewList";
import ThreePillars from "@/components/pillars/ThreePillars";
import { brandings } from "@/components/pillars/brandings";

export default function PillarsPage() {
  return (
    <ReviewList
      path="/pillars"
      linkText="See it on the page"
      items={brandings.map(({ id, name, detail, theme }) => ({
        id,
        name,
        detail,
        node: <ThreePillars theme={theme} />,
      }))}
    />
  );
}
