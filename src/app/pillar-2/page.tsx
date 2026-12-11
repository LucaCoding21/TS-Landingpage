import type { Metadata } from "next";
import ReviewList from "@/components/ReviewList";
import { showcases } from "@/components/pillars/Showcase";
import { WorkoutPillarOnly } from "@/components/pillars/ThreePillars";

export const metadata: Metadata = { title: "Workout pillar video drafts" };

export default function PillarTwoPage() {
  return (
    <ReviewList
      path="/pillar-2"
      linkText="See it on the page"
      hash="#workouts"
      items={showcases.map((showcase) => ({
        ...showcase,
        node: <WorkoutPillarOnly showcase={showcase.id} />,
      }))}
    />
  );
}
