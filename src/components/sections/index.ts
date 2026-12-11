import type { ComponentType } from "react";
import PhotoBoard from "./PhotoBoard";
import PhotoGrid from "./PhotoGrid";
import PhotoMarquee from "./PhotoMarquee";
import PhotoNext from "./PhotoNext";
import PhotoSpotlight from "./PhotoSpotlight";
import VideoChapters from "./VideoChapters";
import VideoCinema from "./VideoCinema";
import VideoFirst from "./VideoFirst";

export const sections: {
  id: string;
  kind: "photos" | "video";
  name: string;
  detail: string;
  Section: ComponentType;
}[] = [
  { id: "1", kind: "photos", name: "Clean grid", detail: "Closest to what you have now", Section: PhotoGrid },
  { id: "2", kind: "photos", name: "The empty spot", detail: "The last tile is for them", Section: PhotoNext },
  { id: "3", kind: "photos", name: "Moving wall", detail: "Photos scroll past on their own", Section: PhotoMarquee },
  { id: "4", kind: "photos", name: "Spotlight", detail: "One big photo, tap to switch", Section: PhotoSpotlight },
  { id: "5", kind: "photos", name: "Photo board", detail: "Prints on the gym wall", Section: PhotoBoard },
  { id: "6", kind: "video", name: "Big video", detail: "Goes between the hero and the photos", Section: VideoCinema },
  { id: "7", kind: "video", name: "Video with chapters", detail: "Goes between the hero and the photos", Section: VideoChapters },
  { id: "8", kind: "video", name: "Watch this first", detail: "Goes between the hero and the photos", Section: VideoFirst },
];
