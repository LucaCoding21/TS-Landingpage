import type { Metadata } from "next";
import ReviewList from "@/components/ReviewList";
import Coach, { coachDrafts } from "@/components/coach/Coach";

export const metadata: Metadata = { title: "Meet the coach drafts" };

export default function CoachPage() {
  return (
    <ReviewList
      path="/coach"
      linkText="See it on the page"
      hash="#coach"
      items={coachDrafts.map((draft) => ({
        ...draft,
        node: <Coach id={draft.id} />,
      }))}
    />
  );
}
