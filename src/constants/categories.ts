import type { ClassCategory, ClassLevel } from "../types";

export const CATEGORIES: readonly ClassCategory[] = [
  "Yoga",
  "HIIT",
  "Strength",
  "Cardio",
  "Pilates",
  "Spin",
  "Boxing",
  "Dance",
];

export const LEVELS: readonly ClassLevel[] = [
  "Beginner",
  "Intermediate",
  "Advanced",
];

/** Decorative icons; always rendered with aria-hidden. */
export const CATEGORY_ICONS: Record<ClassCategory, string> = {
  Yoga: "🧘",
  HIIT: "⚡",
  Strength: "🏋️",
  Cardio: "🏃",
  Pilates: "🤸",
  Spin: "🚴",
  Boxing: "🥊",
  Dance: "💃",
};
