import { notFound } from "next/navigation";
import Faq from "@/components/Faq";
import VideoStrips from "@/components/VideoStrips";
import Coach from "@/components/coach/Coach";
import ReviewScatter from "@/components/google-reviews/ReviewScatter";
import HeroBehind from "@/components/heroes/HeroBehind";
import { scanArts } from "@/components/pillar-drafts/ScanDrafts";
import ThreePillars, { PillarRow } from "@/components/pillars/ThreePillars";
import { scanDrafts } from "@/content-pillar-drafts";

export function generateStaticParams() {
  return scanDrafts.map(({ id }) => ({ id }));
}

export default async function DraftPage({
  params,
}: PageProps<"/scan/[id]">) {
  const { id } = await params;
  const draft = scanDrafts.find((item) => item.id === id);
  if (!draft) notFound();

  return (
    <main>
      <HeroBehind />
      <VideoStrips />
      <ReviewScatter />
      <ThreePillars
        theme="amber"
        showcase="2"
        first={
          <PillarRow
            pillar={{ label: "Pillar #1", ...draft.copy }}
            art={scanArts[id]}
          />
        }
      />
      <Coach id="3" />
      <Faq />
    </main>
  );
}
