import type { ComponentType } from "react";
import HeroBehind from "./HeroBehind";
import HeroForm from "./HeroForm";
import HeroForty from "./HeroForty";
import HeroNumbers from "./HeroNumbers";
import HeroPoster from "./HeroPoster";
import HeroStack from "./HeroStack";

export const heroes: {
  id: string;
  name: string;
  angle: string;
  Hero: ComponentType;
}[] = [
  { id: "1", name: "Full bleed", angle: "The offer, said plainly", Hero: HeroBehind },
  { id: "2", name: "Blue poster", angle: "Mobility", Hero: HeroPoster },
  { id: "3", name: "Your numbers", angle: "The body scan", Hero: HeroNumbers },
  { id: "4", name: "Big 40", angle: "Lower back", Hero: HeroForty },
  { id: "5", name: "Sign-up form", angle: "Coaching", Hero: HeroForm },
  { id: "6", name: "Weight stack", angle: "Strength", Hero: HeroStack },
];
