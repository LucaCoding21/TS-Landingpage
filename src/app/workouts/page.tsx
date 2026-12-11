import type { Metadata } from "next";
import ReviewList from "@/components/ReviewList";
import { PillarSection } from "@/components/pillars/ThreePillars";
import Workouts, { workoutDrafts } from "@/components/workouts/Workouts";

export const metadata: Metadata = { title: "Pillar 3 drafts" };

export default function WorkoutsPage() {
  return (
    <ReviewList
      path="/workouts"
      linkText="See it on the page"
      hash="#workouts"
      items={workoutDrafts.map((draft) => ({
        ...draft,
        node: (
          <PillarSection>
            <Workouts id={draft.id} />
          </PillarSection>
        ),
      }))}
    />
  );
}
