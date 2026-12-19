"use client";

interface PropertyPaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

export default function PropertyPagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
}: PropertyPaginationProps) {
  if (totalItems === 0) {
    return null;
  }

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-col sm:flex-row items-center justify-between gap-4 py-5 px-6 bg-white border border-surface-high rounded-xl shadow-sm"
    >
      <div className="text-sm text-on-surface-variant">
        Showing{" "}
        <span className="font-semibold text-primary">{startItem}</span> to{" "}
        <span className="font-semibold text-primary">{endItem}</span> of{" "}
        <span className="font-semibold text-primary">{totalItems}</span>{" "}
        properties
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
            currentPage <= 1
              ? "bg-surface-low text-on-surface-variant/50 cursor-not-allowed"
              : "bg-surface-low hover:bg-surface-high text-primary cursor-pointer"
          }`}
        >
          <span aria-hidden="true">←</span>
          <span className="hidden sm:inline">Previous</span>
        </button>

        {pages.map((page) => {
          const isCurrent = page === currentPage;
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              aria-current={isCurrent ? "page" : undefined}
              className={`w-10 h-10 rounded-lg text-sm transition-colors ${
                isCurrent
                  ? "bg-primary text-white font-bold shadow-xs"
                  : "bg-surface-low hover:bg-surface-high text-on-surface hover:text-primary font-medium cursor-pointer"
              }`}
            >
              {page}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
            currentPage >= totalPages
              ? "bg-surface-low text-on-surface-variant/50 cursor-not-allowed"
              : "bg-surface-low hover:bg-surface-high text-primary cursor-pointer"
          }`}
        >
          <span className="hidden sm:inline">Next</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </nav>
  );
}
