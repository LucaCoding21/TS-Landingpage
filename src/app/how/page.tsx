import type { Metadata } from "next";
import ReviewList from "@/components/ReviewList";
import { howDrafts } from "@/components/how";

export const metadata: Metadata = { title: "How it works drafts" };

export default function HowPage() {
  return (
    <ReviewList
      path="/how"
      linkText="See it on the page"
      items={howDrafts.map(({ id, name, detail, Draft }) => ({
        id,
        name,
        detail,
        node: <Draft />,
      }))}
    />
  );
}
