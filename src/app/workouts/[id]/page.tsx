import { notFound } from "next/navigation";
import Faq from "@/components/Faq";
import VideoStrips from "@/components/VideoStrips";
import BodyCheck from "@/components/body-check/BodyCheck";
import Coach from "@/components/coach/Coach";
import ReviewScatter from "@/components/google-reviews/ReviewScatter";
import HeroBehind from "@/components/heroes/HeroBehind";
import ThreePillars from "@/components/pillars/ThreePillars";
import Workouts, { workoutDrafts } from "@/components/workouts/Workouts";

export function generateStaticParams() {
  return workoutDrafts.map(({ id }) => ({ id }));
}

export default async function WorkoutDraftPage({
  params,
}: PageProps<"/workouts/[id]">) {
  const { id } = await params;
  const draft = workoutDrafts.find((item) => item.id === id);
  if (!draft) notFound();

  return (
    <main>
      <HeroBehind />
      <VideoStrips />
      <ReviewScatter />
      <ThreePillars
        theme="amber"
        first={<BodyCheck id="5" />}
        third={<Workouts id={draft.id} />}
      />
      <Coach id="3" />
      <Faq />
    </main>
  );
}
