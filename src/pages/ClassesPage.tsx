import { useState } from "react";
import ClassCard from "../components/classes/ClassCard";
import ClassFilterBar from "../components/classes/ClassFilterBar";
import EmptyState from "../components/ui/EmptyState";
import ErrorMessage from "../components/ui/ErrorMessage";
import PageHeader from "../components/ui/PageHeader";
import Pagination from "../components/ui/Pagination";
import Spinner from "../components/ui/Spinner";
import Button from "../components/ui/Button";
import { CLASSES_PER_PAGE } from "../config";
import { useClasses } from "../hooks/useClasses";
import { useDebounce } from "../hooks/useDebounce";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useSpotsLeft } from "../hooks/useSpotsLeft";
import {
  DEFAULT_FILTERS,
  filterAndSortClasses,
  paginate,
  type ClassFilters,
} from "../utils/filterClasses";

export default function ClassesPage() {
  useDocumentTitle("Classes");
  const { classes, status, error, reload } = useClasses();
  const getSpotsLeft = useSpotsLeft();

  // Local UI state: filters and page number only matter to this page.
  const [filters, setFilters] = useState<ClassFilters>(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(filters.search);

  function handleFiltersChange(next: ClassFilters) {
    setFilters(next);
    setPage(1);
  }

  const results = filterAndSortClasses(
    classes,
    { ...filters, search: debouncedSearch },
    getSpotsLeft,
  );
  const totalPages = Math.max(1, Math.ceil(results.length / CLASSES_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const visible = paginate(results, currentPage, CLASSES_PER_PAGE);
  const firstShown =
    results.length === 0 ? 0 : (currentPage - 1) * CLASSES_PER_PAGE + 1;
  const lastShown =
    firstShown + visible.length - (results.length === 0 ? 0 : 1);

  return (
    <>
      <PageHeader
        title="Classes"
        description="Weekly sessions you can book. Places update as bookings are made."
      />
      <ClassFilterBar filters={filters} onChange={handleFiltersChange} />

      {(status === "idle" || status === "loading") && (
        <Spinner label="Loading classes…" />
      )}
      {status === "error" && (
        <ErrorMessage
          message={error ?? "Classes could not be loaded."}
          onRetry={reload}
        />
      )}

      {status === "success" && (
        <>
          <p className="results-count" role="status" aria-live="polite">
            {results.length === 0
              ? "No classes match your filters."
              : `Showing ${firstShown}–${lastShown} of ${results.length} classes`}
          </p>

          {results.length === 0 ? (
            <EmptyState
              title="No classes found"
              description="Try a different search term or remove some of the filters."
            >
              <Button
                variant="secondary"
                onClick={() => handleFiltersChange(DEFAULT_FILTERS)}
              >
                Clear filters
              </Button>
            </EmptyState>
          ) : (
            <div className="grid">
              {visible.map((c) => (
                <ClassCard
                  key={c.id}
                  fitnessClass={c}
                  spotsLeft={getSpotsLeft(c)}
                />
              ))}
            </div>
          )}

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </>
  );
}