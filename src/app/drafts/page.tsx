import type { Metadata } from "next";
import ReviewList from "@/components/ReviewList";
import { drafts } from "@/components/drafts";

export const metadata: Metadata = { title: "Video and photo drafts" };

export default function DraftsPage() {
  return (
    <ReviewList
      path="/drafts"
      linkText="See it under the hero"
      items={drafts.map(({ id, name, detail, Draft }) => ({
        id,
        name,
        detail,
        node: <Draft />,
      }))}
    />
  );
}
