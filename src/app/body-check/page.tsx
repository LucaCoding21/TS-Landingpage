import type { Metadata } from "next";
import ReviewList from "@/components/ReviewList";
import BodyCheck, { bodyChecks } from "@/components/body-check/BodyCheck";
import { PillarSection } from "@/components/pillars/ThreePillars";

export const metadata: Metadata = { title: "Pillar 1 body check drafts" };

export default function BodyCheckPage() {
  return (
    <ReviewList
      path="/body-check"
      linkText="See it on the page"
      hash="#scan"
      items={bodyChecks.map((draft) => ({
        ...draft,
        node: (
          <PillarSection>
            <BodyCheck id={draft.id} />
          </PillarSection>
        ),
      }))}
    />
  );
}
