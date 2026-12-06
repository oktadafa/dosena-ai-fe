import type { RowData } from "@tanstack/react-table";
import type { DataTableInstance } from "./types";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface DataTablePaginationProps<TData extends RowData> {
  table: DataTableInstance<TData>;
  totalRows?: number;
}

export function DataTablePagination<TData extends RowData>({
  table,
  totalRows,
}: DataTablePaginationProps<TData>) {
  const currentPage = table.state.pagination.pageIndex + 1;
  const pageCount = table.getPageCount();
  const pageSize = table.state.pagination.pageSize;
  const rowCount = totalRows ?? table.getFilteredRowModel().rows.length;

  const startRow = Math.min((currentPage - 1) * pageSize + 1, rowCount);
  const endRow = Math.min(currentPage * pageSize, rowCount);

  // Generate page numbers with ellipsis
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (pageCount <= 5) {
      for (let i = 1; i <= pageCount; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, "...", pageCount);
      } else if (currentPage >= pageCount - 2) {
        pages.push(1, "...", pageCount - 2, pageCount - 1, pageCount);
      } else {
        pages.push(1, "...", currentPage, "...", pageCount);
      }
    }
    return pages;
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 mt-2 text-on-surface-variant text-xs border-t border-border/30">
      <span>
        Showing {rowCount > 0 ? startRow : 0} to {endRow} of {rowCount} items
      </span>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
          className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-surface-container-low transition-colors disabled:opacity-40"
          aria-label="Previous page"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {getPageNumbers().map((page, index) => {
          if (page === "...") {
            return (
              <span key={`ellipsis-${index}`} className="px-1 text-outline-stitch select-none">
                ...
              </span>
            );
          }

          const pageNum = Number(page);
          const isSelected = pageNum === currentPage;

          return (
            <button
              key={pageNum}
              type="button"
              onClick={() => table.setPageIndex(pageNum - 1)}
              className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-semibold transition-colors ${
                isSelected
                  ? "bg-primary-container text-on-primary shadow-xs"
                  : "hover:bg-surface-container-low text-on-surface"
              }`}
            >
              {pageNum}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
          className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-surface-container-low transition-colors disabled:opacity-40"
          aria-label="Next page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
