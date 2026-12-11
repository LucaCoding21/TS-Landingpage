import type { Metadata } from "next";
import ReviewList from "@/components/ReviewList";
import { scanArts } from "@/components/pillar-drafts/ScanDrafts";
import { PillarRow, PillarSection } from "@/components/pillars/ThreePillars";
import { scanDrafts } from "@/content-pillar-drafts";

export const metadata: Metadata = { title: "Pillar 1 drafts" };

export default function Drafts() {
  return (
    <ReviewList
      path="/scan"
      linkText="See it on the page"
      hash="#scan"
      items={scanDrafts.map(({ id, name, detail, copy }) => ({
        id,
        name,
        detail,
        node: (
          <PillarSection>
            <PillarRow
              pillar={{ label: "Pillar #1", ...copy }}
              art={scanArts[id]}
            />
          </PillarSection>
        ),
      }))}
    />
  );
}
