import { notFound } from "next/navigation";
import HeroBehind from "@/components/heroes/HeroBehind";
import { sections } from "@/components/sections";
import PhotoGrid from "@/components/sections/PhotoGrid";

export function generateStaticParams() {
  return sections.map(({ id }) => ({ id }));
}

export default async function SectionPage({
  params,
}: PageProps<"/sections/[id]">) {
  const { id } = await params;
  const match = sections.find((section) => section.id === id);
  if (!match) notFound();

  return (
    <main>
      <HeroBehind />
      <match.Section />
      {/* The video drafts sit between the hero and the photos */}
      {match.kind === "video" && <PhotoGrid />}
    </main>
  );
}
