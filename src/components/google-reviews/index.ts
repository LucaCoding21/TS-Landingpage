import type { ComponentType } from "react";
import ReviewBig from "./ReviewBig";
import ReviewCards from "./ReviewCards";
import ReviewFeature from "./ReviewFeature";
import ReviewOne from "./ReviewOne";
import ReviewRows from "./ReviewRows";
import ReviewScatter from "./ReviewScatter";

export const reviewDrafts: {
  id: string;
  name: string;
  detail: string;
  Draft: ComponentType;
}[] = [
  { id: "1", name: "Cards", detail: "Five in a row, swipe on phones", Draft: ReviewCards },
  { id: "2", name: "One at a time", detail: "One big review with arrows", Draft: ReviewOne },
  { id: "3", name: "List", detail: "Plain rows with thin lines", Draft: ReviewRows },
  { id: "4", name: "Short and big", detail: "Only the best few words of each", Draft: ReviewBig },
  { id: "5", name: "One featured", detail: "Mike up front, four beside him", Draft: ReviewFeature },
  { id: "6", name: "Tilted cards", detail: "On the main page now", Draft: ReviewScatter },
];
