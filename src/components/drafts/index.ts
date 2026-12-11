import type { ComponentType } from "react";
import VideoStrips from "@/components/VideoStrips";
import Gallery from "./Gallery";
import SideBySide from "./SideBySide";

/* Video and photos, no text */
export const drafts: {
  id: string;
  name: string;
  detail: string;
  Draft: ComponentType;
}[] = [
  { id: "1", name: "Gallery", detail: "Video on top, staggered photos below", Draft: Gallery },
  { id: "2", name: "Side by side", detail: "Video and photos on one screen", Draft: SideBySide },
  { id: "3", name: "Moving strip", detail: "On the main page now", Draft: VideoStrips },
];
