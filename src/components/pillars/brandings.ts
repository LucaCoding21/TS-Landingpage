export type Theme = "amber" | "blue" | "green" | "red" | "teal";

export const brandings: {
  id: string;
  name: string;
  detail: string;
  theme: Theme;
}[] = [
  { id: "1", name: "Amber and black", detail: "On the main page now", theme: "amber" },
  { id: "2", name: "Royal blue", detail: "The original design in blue", theme: "blue" },
  { id: "3", name: "Forest green", detail: "Calm and premium", theme: "green" },
  { id: "4", name: "Red and black", detail: "Strong and athletic", theme: "red" },
  { id: "5", name: "Teal and coral", detail: "Friendly and modern", theme: "teal" },
];
