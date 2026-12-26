import { CATEGORIES, LEVELS } from "../../constants/categories";
import { WEEKDAYS } from "../../utils/dates";
import {
  DEFAULT_FILTERS,
  hasActiveFilters,
  type ClassFilters,
  type ClassSort,
} from "../../utils/filterClasses";
import Button from "../ui/Button";
import FormField from "../ui/FormField";

interface ClassFilterBarProps {
  filters: ClassFilters;
  onChange: (filters: ClassFilters) => void;
}

export default function ClassFilterBar({
  filters,
  onChange,
}: ClassFilterBarProps) {
  return (
    <form
      className="filters"
      role="search"
      aria-label="Filter classes"
      onSubmit={(e) => e.preventDefault()}
    >
      <FormField id="class-search" label="Search">
        {(a11y) => (
          <input
            {...a11y}
            type="search"
            placeholder="Class, instructor or type"
            value={filters.search}
            onChange={(e) => onChange({ ...filters, search: e.target.value })}
          />
        )}
      </FormField>

      <FormField id="class-category" label="Type">
        {(a11y) => (
          <select
            {...a11y}
            value={filters.category}
            onChange={(e) =>
              onChange({
                ...filters,
                category: e.target.value as ClassFilters["category"],
              })
            }
          >
            <option value="All">All types</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        )}
      </FormField>

      <FormField id="class-level" label="Level">
        {(a11y) => (
          <select
            {...a11y}
            value={filters.level}
            onChange={(e) =>
              onChange({
                ...filters,
                level: e.target.value as ClassFilters["level"],
              })
            }
          >
            <option value="All">All levels</option>
            {LEVELS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        )}
      </FormField>

      <FormField id="class-day" label="Day">
        {(a11y) => (
          <select
            {...a11y}
            value={filters.day}
            onChange={(e) =>
              onChange({
                ...filters,
                day: e.target.value as ClassFilters["day"],
              })
            }
          >
            <option value="All">Any day</option>
            {WEEKDAYS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        )}
      </FormField>

      <FormField id="class-sort" label="Sort by">
        {(a11y) => (
          <select
            {...a11y}
            value={filters.sort}
            onChange={(e) =>
              onChange({ ...filters, sort: e.target.value as ClassSort })
            }
          >
            <option value="time">Day and time</option>
            <option value="title">Name (A–Z)</option>
            <option value="spots">Most places left</option>
          </select>
        )}
      </FormField>

      <div className="filters__clear">
        <Button
          variant="ghost"
          onClick={() => onChange(DEFAULT_FILTERS)}
          disabled={!hasActiveFilters(filters)}
        >
          Clear filters
        </Button>
      </div>
    </form>
  );
}