import { notFound } from "next/navigation";
import VideoStrips from "@/components/VideoStrips";
import ReviewScatter from "@/components/google-reviews/ReviewScatter";
import HeroBehind from "@/components/heroes/HeroBehind";
import ThreePillars from "@/components/pillars/ThreePillars";
import { brandings } from "@/components/pillars/brandings";

export function generateStaticParams() {
  return brandings.map(({ id }) => ({ id }));
}

export default async function PillarsDraftPage({
  params,
}: PageProps<"/pillars/[id]">) {
  const { id } = await params;
  const match = brandings.find((branding) => branding.id === id);
  if (!match) notFound();

  return (
    <main>
      <HeroBehind />
      <VideoStrips />
      <ReviewScatter />
      <div id="pillars">
        <ThreePillars theme={match.theme} />
      </div>
    </main>
  );
}
