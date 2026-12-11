import { notFound } from "next/navigation";
import Faq from "@/components/Faq";
import VideoStrips from "@/components/VideoStrips";
import BodyCheck, { bodyChecks } from "@/components/body-check/BodyCheck";
import Coach from "@/components/coach/Coach";
import ReviewScatter from "@/components/google-reviews/ReviewScatter";
import HeroBehind from "@/components/heroes/HeroBehind";
import ThreePillars from "@/components/pillars/ThreePillars";

export function generateStaticParams() {
  return bodyChecks.map(({ id }) => ({ id }));
}

export default async function BodyCheckDraftPage({
  params,
}: PageProps<"/body-check/[id]">) {
  const { id } = await params;
  const draft = bodyChecks.find((item) => item.id === id);
  if (!draft) notFound();

  return (
    <main>
      <HeroBehind />
      <VideoStrips />
      <ReviewScatter />
      <ThreePillars
        theme="amber"
        showcase="2"
        first={<BodyCheck id={draft.id} />}
      />
      <Coach id="3" />
      <Faq />
    </main>
  );
}
