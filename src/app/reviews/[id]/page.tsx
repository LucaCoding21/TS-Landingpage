import { notFound } from "next/navigation";
import VideoStrips from "@/components/VideoStrips";
import HeroBehind from "@/components/heroes/HeroBehind";
import { reviewDrafts } from "@/components/google-reviews";

export function generateStaticParams() {
  return reviewDrafts.map(({ id }) => ({ id }));
}

export default async function ReviewDraftPage({
  params,
}: PageProps<"/reviews/[id]">) {
  const { id } = await params;
  const match = reviewDrafts.find((draft) => draft.id === id);
  if (!match) notFound();

  return (
    <main>
      <HeroBehind />
      <VideoStrips />
      <match.Draft />
    </main>
  );
}
