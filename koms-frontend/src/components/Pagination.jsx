import React from "react";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  hasNext,
  hasPrev,
}) {
  if (totalPages <= 1) return null;

  const pages = [];
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, currentPage + 2);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  return (
    <nav className="pagination" aria-label="Page navigation">
      <button
        className="pagination__btn"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={!hasPrev}
        aria-label="Previous page"
      >
        &laquo; Prev
      </button>

      {start > 1 && (
        <>
          <button className="pagination__btn" onClick={() => onPageChange(1)}>
            1
          </button>
          {start > 2 && <span className="pagination__dots">&hellip;</span>}
        </>
      )}

      {pages.map((page) => (
        <button
          key={page}
          className={`pagination__btn ${
            page === currentPage ? "pagination__btn--active" : ""
          }`}
          onClick={() => onPageChange(page)}
          aria-current={page === currentPage ? "page" : undefined}
        >
          {page}
        </button>
      ))}

      {end < totalPages && (
        <>
          {end < totalPages - 1 && (
            <span className="pagination__dots">&hellip;</span>
          )}
          <button
            className="pagination__btn"
            onClick={() => onPageChange(totalPages)}
          >
            {totalPages}
          </button>
        </>
      )}

      <button
        className="pagination__btn"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={!hasNext}
        aria-label="Next page"
      >
        Next &raquo;
      </button>
    </nav>
  );
}
