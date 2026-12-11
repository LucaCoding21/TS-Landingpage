import { notFound } from "next/navigation";
import { PhotoStrips } from "@/components/VideoStrips";
import ReviewScatter from "@/components/google-reviews/ReviewScatter";
import HeroBehind from "@/components/heroes/HeroBehind";
import { vslDrafts } from "@/components/vsl";

export function generateStaticParams() {
  return vslDrafts.map(({ id }) => ({ id }));
}

export default async function VslDraftPage({ params }: PageProps<"/vsl/[id]">) {
  const { id } = await params;
  const match = vslDrafts.find((draft) => draft.id === id);
  if (!match) notFound();

  return (
    <main>
      <HeroBehind />
      <div style={{ background: "var(--paper)" }}>
        <match.Draft />
        <PhotoStrips />
      </div>
      <ReviewScatter />
    </main>
  );
}
