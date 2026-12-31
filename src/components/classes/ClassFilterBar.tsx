import type { ClassFilters } from "../../utils/filterClasses";
interface Props { filters: ClassFilters; onChange: (filters: ClassFilters) => void; }
export default function ClassFilterBar({ filters, onChange }: Props) {
  const update = (key: keyof ClassFilters, value: string) => onChange({ ...filters, [key]: value });
  return <div className="filters" aria-label="Filter classes">
    <label>Search classes<input value={filters.search} onChange={(e) => update("search", e.target.value)} placeholder="Search classes…" /></label>
    <label>Category<select value={filters.category} onChange={(e) => update("category", e.target.value)}><option value="all">All categories</option>{["Yoga", "HIIT", "Pilates", "Strength", "Dance", "Cycling"].map((x) => <option key={x}>{x}</option>)}</select></label>
    <label>Level<select value={filters.level} onChange={(e) => update("level", e.target.value)}><option value="all">All levels</option>{["Beginner", "Intermediate", "Advanced", "All levels"].map((x) => <option key={x}>{x}</option>)}</select></label>
    <label>Day<select value={filters.day} onChange={(e) => update("day", e.target.value)}><option value="all">All days</option>{["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((x) => <option key={x}>{x}</option>)}</select></label>
    <label>Sort by<select value={filters.sort} onChange={(e) => update("sort", e.target.value)}><option value="title">Name</option><option value="day">Day</option><option value="availability">Availability</option></select></label>
  </div>;
}
