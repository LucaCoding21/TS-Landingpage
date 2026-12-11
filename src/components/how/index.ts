import type { ComponentType } from "react";
import HowColumns from "./HowColumns";
import HowPanels from "./HowPanels";
import HowRows from "./HowRows";
import HowSplit from "./HowSplit";
import HowTriptych from "./HowTriptych";

export const howDrafts: {
  id: string;
  name: string;
  detail: string;
  Draft: ComponentType;
}[] = [
  { id: "1", name: "Three videos", detail: "Edge to edge, dark", Draft: HowTriptych },
  { id: "2", name: "Like the hero", detail: "Video one side, steps the other, dark", Draft: HowSplit },
  { id: "3", name: "Big words", detail: "One step per row, light", Draft: HowRows },
  { id: "4", name: "Full screens", detail: "Each step takes over as you scroll, dark", Draft: HowPanels },
  { id: "5", name: "Columns", detail: "Black and white videos, light", Draft: HowColumns },
];
