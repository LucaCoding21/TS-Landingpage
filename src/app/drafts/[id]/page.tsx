import { notFound } from "next/navigation";
import { drafts } from "@/components/drafts";
import HeroBehind from "@/components/heroes/HeroBehind";

export function generateStaticParams() {
  return drafts.map(({ id }) => ({ id }));
}

export default async function DraftPage({ params }: PageProps<"/drafts/[id]">) {
  const { id } = await params;
  const match = drafts.find((draft) => draft.id === id);
  if (!match) notFound();

  return (
    <main>
      <HeroBehind />
      <match.Draft />
    </main>
  );
}
