import type {
  ClassCategory,
  ClassLevel,
  FitnessClass,
  Weekday,
} from "../types";
import { WEEKDAYS } from "./dates";

export type ClassSort = "time" | "title" | "spots";

export interface ClassFilters {
  search: string;
  category: ClassCategory | "All";
  level: ClassLevel | "All";
  day: Weekday | "All";
  sort: ClassSort;
}

export const DEFAULT_FILTERS: ClassFilters = {
  search: "",
  category: "All",
  level: "All",
  day: "All",
  sort: "time",
};

export function hasActiveFilters(filters: ClassFilters): boolean {
  return (
    filters.search.trim() !== "" ||
    filters.category !== "All" ||
    filters.level !== "All" ||
    filters.day !== "All"
  );
}

/** Pure function so that filtering and sorting can be unit tested. */
export function filterAndSortClasses(
  classes: readonly FitnessClass[],
  filters: ClassFilters,
  getSpots: (fitnessClass: FitnessClass) => number,
): FitnessClass[] {
  const query = filters.search.trim().toLowerCase();

  const matches = classes.filter((c) => {
    const matchesSearch =
      query === "" ||
      c.title.toLowerCase().includes(query) ||
      c.instructor.toLowerCase().includes(query) ||
      c.category.toLowerCase().includes(query);
    return (
      matchesSearch &&
      (filters.category === "All" || c.category === filters.category) &&
      (filters.level === "All" || c.level === filters.level) &&
      (filters.day === "All" || c.day === filters.day)
    );
  });

  return [...matches].sort((a, b) => {
    switch (filters.sort) {
      case "title":
        return a.title.localeCompare(b.title);
      case "spots":
        return getSpots(b) - getSpots(a);
      case "time":
      default: {
        const dayDiff = WEEKDAYS.indexOf(a.day) - WEEKDAYS.indexOf(b.day);
        return dayDiff !== 0 ? dayDiff : a.startTime.localeCompare(b.startTime);
      }
    }
  });
}

export function paginate<T>(
  items: readonly T[],
  page: number,
  pageSize: number,
): T[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}