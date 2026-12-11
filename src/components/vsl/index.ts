import type { ComponentType } from "react";
import VslAmber from "./VslAmber";
import VslBigType from "./VslBigType";
import VslMarker from "./VslMarker";
import VslNotes from "./VslNotes";
import VslSplit from "./VslSplit";

export const vslDrafts: {
  id: string;
  name: string;
  detail: string;
  Draft: ComponentType;
}[] = [
  { id: "1", name: "Highlighter", detail: "On the main page now", Draft: VslMarker },
  { id: "2", name: "Side by side", detail: "Three benefits next to the video", Draft: VslSplit },
  { id: "3", name: "Amber band", detail: "Three benefits under the video", Draft: VslAmber },
  { id: "4", name: "Tilted notes", detail: "Three benefits pinned around the video", Draft: VslNotes },
  { id: "5", name: "Big type", detail: "Title and video only", Draft: VslBigType },
];
