import type { Metadata } from "next";
import ReviewList from "@/components/ReviewList";
import { sections } from "@/components/sections";

export const metadata: Metadata = { title: "Section drafts" };

export default function SectionsPage() {
  return (
    <ReviewList
      path="/sections"
      linkText="See it under the hero"
      items={sections.map(({ id, name, detail, Section }) => ({
        id,
        name,
        detail,
        node: <Section />,
      }))}
    />
  );
}
