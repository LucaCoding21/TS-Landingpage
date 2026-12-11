import type { Metadata } from "next";
import ReviewList from "@/components/ReviewList";
import { vslDrafts } from "@/components/vsl";

export const metadata: Metadata = { title: "Title and video drafts" };

export default function VslPage() {
  return (
    <ReviewList
      path="/vsl"
      linkText="See it on the page"
      items={vslDrafts.map(({ id, name, detail, Draft }) => ({
        id,
        name,
        detail,
        node: <Draft />,
      }))}
    />
  );
}
