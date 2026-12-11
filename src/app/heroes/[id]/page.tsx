import { notFound } from "next/navigation";
import { heroes } from "@/components/heroes";

export function generateStaticParams() {
  return heroes.map(({ id }) => ({ id }));
}

export default async function HeroPage({ params }: PageProps<"/heroes/[id]">) {
  const { id } = await params;
  const match = heroes.find((hero) => hero.id === id);
  if (!match) notFound();

  return (
    <main>
      <match.Hero />
    </main>
  );
}
