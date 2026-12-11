import Faq from "@/components/Faq";
import Coach from "@/components/coach/Coach";
import Comeback from "@/components/comeback/Comeback";
import EnergyVideo from "@/components/comeback/EnergyVideo";
import MoveKettlebell from "@/components/comeback/MoveKettlebell";
import ReviewScatter from "@/components/google-reviews/ReviewScatter";
import LabHero from "@/components/hero-lab/LabHero";
import PhoneHero from "@/components/hero-lab/PhoneHero";
import MovingClips from "@/components/move-lab/MovingClips";
import VslMarker from "@/components/vsl/VslMarker";
import Workouts from "@/components/workouts/Workouts";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main>
      {/* Desktop and phone each have their own hero */}
      <LabHero layout="real" photo="kettlebell" headline="named" phoneHidden />
      <PhoneHero />
      {/* Desktop: headline and main video, then the clips. Phones: the
          clips first, right under the hero. */}
      <div className={styles.videos}>
        <VslMarker />
        <MovingClips />
      </div>
      <ReviewScatter />
      <Comeback
        first={<EnergyVideo />}
        second={<MoveKettlebell />}
        third={<Workouts id="4" />}
      />
      <Coach id="3" />
      <Faq />
    </main>
  );
}
