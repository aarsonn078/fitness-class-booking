/** Today's date as YYYY-MM-DD in the visitor's local time zone. */
export function getToday(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function toISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-GB", {
    weekday: "short", day: "numeric", month: "short", year: "numeric",
  });
}

export function isPastISODate(iso: string): boolean {
  return Boolean(iso) && iso < getToday();
}

export function nextOccurrence(dayName: string, from = new Date()): Date {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const target = days.findIndex((day) => day.toLowerCase() === dayName.toLowerCase());
  if (target < 0) throw new Error(`Unknown weekday: ${dayName}`);
  const result = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  let difference = (target - result.getDay() + 7) % 7;
  if (difference === 0) difference = 7;
  result.setDate(result.getDate() + difference);
  return result;
}
