import { stories } from "@/content";

/* Row by row, the order people see them in a three-column grid */
export const storyList = [0, 1, 2].flatMap((row) =>
  stories.map((column) => column[row]),
);
