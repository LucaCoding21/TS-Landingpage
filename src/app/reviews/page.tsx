import type { Metadata } from "next";
import ReviewList from "@/components/ReviewList";
import { reviewDrafts } from "@/components/google-reviews";

export const metadata: Metadata = { title: "Google review drafts" };

export default function ReviewsPage() {
  return (
    <ReviewList
      path="/reviews"
      linkText="See it on the page"
      items={reviewDrafts.map(({ id, name, detail, Draft }) => ({
        id,
        name,
        detail,
        node: <Draft />,
      }))}
    />
  );
}
