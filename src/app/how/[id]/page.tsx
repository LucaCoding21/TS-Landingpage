import { notFound } from "next/navigation";
import VideoStrips from "@/components/VideoStrips";
import ReviewScatter from "@/components/google-reviews/ReviewScatter";
import HeroBehind from "@/components/heroes/HeroBehind";
import { howDrafts } from "@/components/how";

export function generateStaticParams() {
  return howDrafts.map(({ id }) => ({ id }));
}

export default async function HowDraftPage({ params }: PageProps<"/how/[id]">) {
  const { id } = await params;
  const match = howDrafts.find((draft) => draft.id === id);
  if (!match) notFound();

  return (
    <main>
      <HeroBehind />
      <VideoStrips />
      <ReviewScatter />
      <div id="how">
        <match.Draft />
      </div>
    </main>
  );
}
