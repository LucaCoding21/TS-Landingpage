import { notFound } from "next/navigation";
import VideoStrips from "@/components/VideoStrips";
import ReviewScatter from "@/components/google-reviews/ReviewScatter";
import HeroBehind from "@/components/heroes/HeroBehind";
import { showcases } from "@/components/pillars/Showcase";
import ThreePillars from "@/components/pillars/ThreePillars";

export function generateStaticParams() {
  return showcases.map(({ id }) => ({ id }));
}

export default async function PillarTwoDraftPage({
  params,
}: PageProps<"/pillar-2/[id]">) {
  const { id } = await params;
  const match = showcases.find((showcase) => showcase.id === id);
  if (!match) notFound();

  return (
    <main>
      <HeroBehind />
      <VideoStrips />
      <ReviewScatter />
      <ThreePillars theme="amber" showcase={match.id} />
    </main>
  );
}
