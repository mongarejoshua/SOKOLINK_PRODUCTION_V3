import { useMemo, useState, type ReactNode } from 'react';
import { Pagination } from '@/components/data-display/Pagination';

export interface TableColumn<T> {
  id: string;
  header: string;
  accessor: (row: T) => ReactNode;
  sortValue?: (row: T) => string | number | Date | null;
  cell?: (row: T) => ReactNode;
  isRowHeader?: boolean;
}

export interface TableSort {
  columnId: string;
  direction: 'asc' | 'desc';
}

export function DataTable<T>({
  rows,
  columns,
  rowKey,
  caption,
  loading = false,
  error,
  emptyMessage = 'No records to display.',
  onRetry,
  selectable = false,
  selectedRowKeys = [],
  onSelectionChange,
  rowActions,
  pagination,
  sortMode = 'client',
  sort,
  onSortChange,
}: {
  rows: readonly T[];
  columns: readonly TableColumn<T>[];
  rowKey: (row: T) => string;
  caption: string;
  loading?: boolean;
  error?: string;
  emptyMessage?: string;
  onRetry?: () => void;
  selectable?: boolean;
  selectedRowKeys?: readonly string[];
  onSelectionChange?: (selected: readonly string[]) => void;
  rowActions?: (row: T) => ReactNode;
  pagination?: {
    page: number;
    pageSize: number;
    totalItems: number;
    onPageChange: (page: number) => void;
    onPageSizeChange?: (pageSize: number) => void;
  };
  sortMode?: 'client' | 'server';
  sort?: TableSort;
  onSortChange?: (sort: TableSort) => void;
}) {
  const [clientSort, setClientSort] = useState<TableSort>();
  const currentSort = sortMode === 'server' ? sort : clientSort;

  const sortedRows = useMemo(() => {
    if (sortMode === 'server' || !currentSort) return [...rows];
    const column = columns.find(({ id }) => id === currentSort.columnId);
    if (!column?.sortValue) return [...rows];
    const direction = currentSort.direction === 'asc' ? 1 : -1;
    return [...rows].sort((first, second) => {
      const a = column.sortValue?.(first);
      const b = column.sortValue?.(second);
      if (a == null || b == null) return a == null ? (b == null ? 0 : 1) : -1;
      const firstValue = a instanceof Date ? a.getTime() : a;
      const secondValue = b instanceof Date ? b.getTime() : b;
      if (typeof firstValue === 'number' && typeof secondValue === 'number') {
        return (firstValue - secondValue) * direction;
      }
      return (
        String(firstValue).localeCompare(String(secondValue), undefined, {
          numeric: true,
          sensitivity: 'base',
        }) * direction
      );
    });
  }, [rows, columns, currentSort, sortMode]);

  const paginationPageSize = pagination
    ? Number.isFinite(pagination.pageSize) && pagination.pageSize > 0
      ? Math.max(1, Math.floor(pagination.pageSize))
      : 1
    : 1;
  const paginationTotalPages = pagination
    ? Math.ceil(
        (Number.isFinite(pagination.totalItems)
          ? Math.max(0, Math.floor(pagination.totalItems))
          : 0) / paginationPageSize,
      )
    : 0;
  const requestedPage =
    pagination && Number.isFinite(pagination.page)
      ? Math.floor(pagination.page)
      : 1;
  const currentPage = pagination
    ? paginationTotalPages === 0
      ? 0
      : Math.min(Math.max(1, requestedPage), paginationTotalPages)
    : 1;
  const visibleRows =
    pagination && sortMode === 'client'
      ? sortedRows.slice(
          (currentPage - 1) * paginationPageSize,
          currentPage * paginationPageSize,
        )
      : sortedRows;

  function changeSort(column: TableColumn<T>) {
    if (!column.sortValue) return;
    const nextSort: TableSort = {
      columnId: column.id,
      direction:
        currentSort?.columnId === column.id && currentSort.direction === 'asc'
          ? 'desc'
          : 'asc',
    };
    if (sortMode === 'server') onSortChange?.(nextSort);
    else setClientSort(nextSort);
  }

  function toggleRow(key: string) {
    const next = selectedRowKeys.includes(key)
      ? selectedRowKeys.filter((selected) => selected !== key)
      : [...selectedRowKeys, key];
    onSelectionChange?.(next);
  }

  const visibleKeys = visibleRows.map(rowKey);
  const allVisibleSelected =
    visibleKeys.length > 0 &&
    visibleKeys.every((key) => selectedRowKeys.includes(key));

  return (
    <div className="sl-data-table">
      {error ? (
        <div className="alert alert-danger" role="alert">
          <p className="mb-2">{error}</p>
          {onRetry && (
            <button
              type="button"
              className="btn btn-outline-danger btn-sm"
              onClick={onRetry}
            >
              Retry
            </button>
          )}
        </div>
      ) : (
        <div className="table-responsive">
          {loading && (
            <span className="visually-hidden" role="status">
              Loading records
            </span>
          )}
          <table className="table table-hover align-middle mb-0">
            <caption className="visually-hidden">{caption}</caption>
            <thead>
              <tr>
                {selectable && (
                  <th scope="col">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      aria-label="Select all visible rows"
                      checked={allVisibleSelected}
                      disabled={visibleRows.length === 0}
                      onChange={() => {
                        const next = allVisibleSelected
                          ? selectedRowKeys.filter(
                              (key) => !visibleKeys.includes(key),
                            )
                          : [...new Set([...selectedRowKeys, ...visibleKeys])];
                        onSelectionChange?.(next);
                      }}
                    />
                  </th>
                )}
                {columns.map((column) => (
                  <th
                    scope="col"
                    key={column.id}
                    aria-sort={
                      currentSort?.columnId === column.id
                        ? currentSort.direction === 'asc'
                          ? 'ascending'
                          : 'descending'
                        : undefined
                    }
                  >
                    {column.sortValue ? (
                      <button
                        type="button"
                        className="sl-table-sort"
                        aria-label={`Sort by ${column.header}`}
                        onClick={() => changeSort(column)}
                      >
                        {column.header}
                        <span className="ms-1" aria-hidden="true">
                          {currentSort?.columnId === column.id
                            ? currentSort.direction === 'asc'
                              ? '↑'
                              : '↓'
                            : '↕'}
                        </span>
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                ))}
                {rowActions && <th scope="col">Actions</th>}
              </tr>
            </thead>
            <tbody aria-busy={loading}>
              {loading ? (
                Array.from({ length: 3 }, (_, row) => (
                  <tr key={`loading-${row}`} aria-hidden="true">
                    {Array.from(
                      {
                        length:
                          columns.length +
                          Number(selectable) +
                          Number(Boolean(rowActions)),
                      },
                      (_, cell) => (
                        <td key={`loading-${row}-${cell}`}>
                          <span className="placeholder col-8" />
                        </td>
                      ),
                    )}
                  </tr>
                ))
              ) : visibleRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={
                      columns.length +
                      Number(selectable) +
                      Number(Boolean(rowActions))
                    }
                  >
                    <div className="empty-state my-2" role="status">
                      {emptyMessage}
                    </div>
                  </td>
                </tr>
              ) : (
                visibleRows.map((row) => {
                  const key = rowKey(row);
                  return (
                    <tr key={key}>
                      {selectable && (
                        <td>
                          <input
                            type="checkbox"
                            className="form-check-input"
                            aria-label={`Select row ${key}`}
                            checked={selectedRowKeys.includes(key)}
                            onChange={() => toggleRow(key)}
                          />
                        </td>
                      )}
                      {columns.map((column) =>
                        column.isRowHeader ? (
                          <th
                            className="fw-semibold"
                            scope="row"
                            key={column.id}
                          >
                            {column.cell?.(row) ?? column.accessor(row)}
                          </th>
                        ) : (
                          <td key={column.id}>
                            {column.cell?.(row) ?? column.accessor(row)}
                          </td>
                        ),
                      )}
                      {rowActions && <td>{rowActions(row)}</td>}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}
      {pagination && (
        <div className="mt-3">
          <Pagination
            page={pagination.page}
            pageSize={pagination.pageSize}
            totalItems={pagination.totalItems}
            onPageChange={pagination.onPageChange}
            onPageSizeChange={pagination.onPageSizeChange}
          />
        </div>
      )}
    </div>
  );
}
