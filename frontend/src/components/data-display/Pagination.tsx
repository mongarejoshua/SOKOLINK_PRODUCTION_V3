import { useId } from 'react';
export function Pagination({
  page,
  pageSize,
  totalItems,
  pageSizeOptions = [10, 25, 50],
  onPageChange,
  onPageSizeChange,
  label = 'Table pages',
}: {
  page: number;
  pageSize: number;
  totalItems: number;
  pageSizeOptions?: readonly number[];
  onPageChange: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  label?: string;
}) {
  const navId = useId();
  const safePageSize =
    Number.isFinite(pageSize) && pageSize > 0
      ? Math.max(1, Math.floor(pageSize))
      : 1;
  const safeTotalItems =
    Number.isFinite(totalItems) && totalItems > 0 ? Math.floor(totalItems) : 0;
  const totalPages = Math.ceil(safeTotalItems / safePageSize);
  const requestedPage = Number.isFinite(page) ? Math.floor(page) : 1;
  const currentPage =
    totalPages === 0 ? 0 : Math.min(Math.max(1, requestedPage), totalPages);
  const pages =
    totalPages <= 7
      ? Array.from({ length: totalPages }, (_, index) => index + 1)
      : [
          1,
          ...(currentPage > 3 ? (['ellipsis-left'] as const) : []),
          ...Array.from(
            {
              length:
                Math.min(totalPages - 1, currentPage + 1) -
                Math.max(2, currentPage - 1) +
                1,
            },
            (_, index) => Math.max(2, currentPage - 1) + index,
          ),
          ...(currentPage < totalPages - 2
            ? (['ellipsis-right'] as const)
            : []),
          totalPages,
        ];
  const firstItem =
    currentPage === 0 ? 0 : (currentPage - 1) * safePageSize + 1;
  const lastItem = Math.min(currentPage * safePageSize, safeTotalItems);

  return (
    <div className="sl-pagination d-flex flex-wrap align-items-center justify-content-between gap-3">
      <p className="small text-secondary mb-0" aria-live="polite">
        {safeTotalItems === 0
          ? 'No records'
          : `Showing ${firstItem}–${lastItem} of ${safeTotalItems}`}
      </p>
      <div className="d-flex align-items-center flex-wrap gap-3">
        {onPageSizeChange && (
          <label
            className="d-flex align-items-center gap-2 small"
            htmlFor={`${navId}-size`}
          >
            Rows per page
            <select
              id={`${navId}-size`}
              className="form-select form-select-sm"
              value={safePageSize}
              onChange={(event) =>
                onPageSizeChange(Number(event.currentTarget.value))
              }
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>
        )}
        <nav aria-label={label}>
          <ul className="pagination pagination-sm mb-0">
            <li className={`page-item${currentPage <= 1 ? ' disabled' : ''}`}>
              <button
                type="button"
                className="page-link"
                aria-label="Previous page"
                disabled={currentPage <= 1}
                onClick={() => onPageChange(currentPage - 1)}
              >
                Previous
              </button>
            </li>
            {pages.map((pageNumber) =>
              typeof pageNumber === 'string' ? (
                <li className="page-item disabled" key={pageNumber}>
                  <span className="page-link" aria-hidden="true">
                    …
                  </span>
                </li>
              ) : (
                <li
                  className={`page-item${pageNumber === currentPage ? ' active' : ''}`}
                  key={pageNumber}
                >
                  <button
                    type="button"
                    className="page-link"
                    aria-label={`Page ${pageNumber}`}
                    aria-current={
                      pageNumber === currentPage ? 'page' : undefined
                    }
                    onClick={() => onPageChange(pageNumber)}
                  >
                    {pageNumber}
                  </button>
                </li>
              ),
            )}
            <li
              className={`page-item${currentPage === 0 || currentPage >= totalPages ? ' disabled' : ''}`}
            >
              <button
                type="button"
                className="page-link"
                aria-label="Next page"
                disabled={currentPage === 0 || currentPage >= totalPages}
                onClick={() => onPageChange(currentPage + 1)}
              >
                Next
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
