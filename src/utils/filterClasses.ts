import type { FitnessClass } from "../types";

export interface ClassFilters {
  search: string;
  category: string;
  level: string;
  day: string;
  sort: "title" | "day" | "availability";
}

export const DEFAULT_FILTERS: ClassFilters = {
  search: "", category: "all", level: "all", day: "all", sort: "title",
};

export function filterAndSortClasses(
  classes: readonly FitnessClass[],
  filters: ClassFilters,
  getSpotsLeft: (fitnessClass: FitnessClass) => number,
): FitnessClass[] {
  const term = filters.search.trim().toLowerCase();
  const filtered = classes.filter((item) => {
    const searchable = [item.title, item.category, item.instructor, item.level, item.day].join(" ").toLowerCase();
    return (!term || searchable.includes(term)) &&
      (filters.category === "all" || item.category === filters.category) &&
      (filters.level === "all" || item.level === filters.level) &&
      (filters.day === "all" || item.day === filters.day);
  });
  return filtered.sort((a, b) => {
    if (filters.sort === "day") return a.day.localeCompare(b.day) || a.startTime.localeCompare(b.startTime);
    if (filters.sort === "availability") return getSpotsLeft(b) - getSpotsLeft(a);
    return a.title.localeCompare(b.title);
  });
}

export function paginate<T>(items: readonly T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}
