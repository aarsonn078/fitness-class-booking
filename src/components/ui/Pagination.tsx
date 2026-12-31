import Button from "./Button";
interface PaginationProps { currentPage: number; totalPages: number; onPageChange: (page: number) => void; }
export default function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  if (totalPages <= 1) return null;
  return <nav className="pagination" aria-label="Pagination">
    <Button variant="secondary" disabled={currentPage <= 1} onClick={() => onPageChange(currentPage - 1)}>Previous</Button>
    <span>Page {currentPage} of {totalPages}</span>
    <Button variant="secondary" disabled={currentPage >= totalPages} onClick={() => onPageChange(currentPage + 1)}>Next</Button>
  </nav>;
}
