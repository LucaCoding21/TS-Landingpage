import { notFound } from "next/navigation";
import Faq from "@/components/Faq";
import VideoStrips from "@/components/VideoStrips";
import Coach, { coachDrafts } from "@/components/coach/Coach";
import ReviewScatter from "@/components/google-reviews/ReviewScatter";
import HeroBehind from "@/components/heroes/HeroBehind";
import ThreePillars from "@/components/pillars/ThreePillars";

export function generateStaticParams() {
  return coachDrafts.map(({ id }) => ({ id }));
}

export default async function CoachDraftPage({
  params,
}: PageProps<"/coach/[id]">) {
  const { id } = await params;
  const match = coachDrafts.find((draft) => draft.id === id);
  if (!match) notFound();

  return (
    <main>
      <HeroBehind />
      <VideoStrips />
      <ReviewScatter />
      <ThreePillars theme="amber" showcase="2" />
      <div id="coach">
        <Coach id={match.id} />
      </div>
      <Faq />
    </main>
  );
}
