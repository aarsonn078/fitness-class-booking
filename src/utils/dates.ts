import type { Weekday } from "../types";

export const WEEKDAYS: readonly Weekday[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

// Index matches Date.getDay() (0 = Sunday).
const JS_DAY_TO_WEEKDAY: readonly Weekday[] = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function toISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Parses YYYY-MM-DD as a local date. Returns null for invalid input. */
export function parseISODate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [, year, month, day] = match;
  const date = new Date(Number(year), Number(month) - 1, Number(day));
  const isRealDate =
    date.getFullYear() === Number(year) &&
    date.getMonth() === Number(month) - 1 &&
    date.getDate() === Number(day);
  return isRealDate ? date : null;
}

export function weekdayOf(date: Date): Weekday {
  return JS_DAY_TO_WEEKDAY[date.getDay()];
}

/** The next date (today included) that falls on the given weekday. */
export function nextOccurrence(day: Weekday, from: Date = new Date()): Date {
  const target = JS_DAY_TO_WEEKDAY.indexOf(day);
  const result = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const daysAhead = (target - result.getDay() + 7) % 7;
  result.setDate(result.getDate() + daysAhead);
  return result;
}

export function isBeforeToday(date: Date, today: Date = new Date()): boolean {
  const startOfToday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );
  return date < startOfToday;
}

export function formatDate(iso: string): string {
  const date = parseISODate(iso);
  if (!date) return iso;
  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function isPastISODate(iso: string, today: Date = new Date()): boolean {
  const date = parseISODate(iso);
  return date ? isBeforeToday(date, today) : false;
}