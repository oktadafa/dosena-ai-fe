import * as React from "react";
import {
  useTable,
  type SortingState,
  type ColumnFiltersState,
  type RowData,
} from "@tanstack/react-table";
import { defaultTableFeatures } from "./features";
import type { DataTableColumnDef, DataTableInstance } from "./types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "#components/ui/table";
import { Skeleton } from "#components/ui/skeleton";
import { DataTablePagination } from "./pagination";
import { DataTableColumnHeader } from "./column-header";
import { Inbox } from "lucide-react";
import { cn } from "cn";

export interface DataTableProps<TData extends RowData, TValue = unknown> {
  columns: DataTableColumnDef<TData, TValue>[];
  data: TData[];
  isLoading?: boolean;
  pageSize?: number;
  emptyMessage?: string | React.ReactNode;
  renderToolbar?: (table: DataTableInstance<TData>) => React.ReactNode;
  className?: string;
  tableClassName?: string;
  showPagination?: boolean;
  totalCount?: number;
}

export function DataTable<TData extends RowData, TValue = unknown>({
  columns,
  data,
  isLoading = false,
  pageSize = 5,
  emptyMessage = "No results found.",
  renderToolbar,
  className,
  tableClassName,
  showPagination = true,
  totalCount,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );

  const table = useTable({
    features: defaultTableFeatures,
    data,
    columns: columns as DataTableColumnDef<TData, unknown>[],
    state: {
      sorting,
      columnFilters,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize,
      },
    },
  });

  return (
    <div className={cn("flex flex-col gap-4 w-full", className)}>
      {/* Optional Toolbar / Search / Filter Header */}
      {renderToolbar && renderToolbar(table)}

      {/* Table Container */}
      <div className={cn("overflow-x-auto rounded-xl", tableClassName)}>
        <Table className="w-full text-left">
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow
                key={headerGroup.id}
                className="bg-surface-container-low text-on-surface-variant text-xs uppercase tracking-wider font-semibold hover:bg-surface-container-low border-b-0"
              >
                {headerGroup.headers.map((header, index) => {
                  const isFirst = index === 0;
                  const isLast = index === headerGroup.headers.length - 1;
                  return (
                    <TableHead
                      key={header.id}
                      className={cn(
                        "py-2.5 px-4 h-auto text-on-surface-variant",
                        isFirst && "rounded-l-lg",
                        isLast && "rounded-r-lg",
                      )}
                    >
                      {header.isPlaceholder ? null : (
                        <table.FlexRender header={header} />
                      )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>

          <TableBody className="divide-y divide-surface-container-low text-sm">
            {isLoading ? (
              // Loading Skeleton State
              Array.from({ length: pageSize }).map((_, rowIndex) => (
                <TableRow
                  key={`skeleton-row-${rowIndex}`}
                  className="hover:bg-transparent"
                >
                  {columns.map((_, colIndex) => (
                    <TableCell
                      key={`skeleton-cell-${colIndex}`}
                      className="py-4 px-4"
                    >
                      <Skeleton className="h-5 w-full max-w-[140px] rounded-md" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : table.getRowModel().rows?.length ? (
              // Data Rows
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="hover:bg-surface-container-low/50 transition-colors group border-b border-surface-container-low"
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className="py-3.5 px-4 align-middle"
                    >
                      <table.FlexRender cell={cell} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              // Empty State
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={columns.length}
                  className="h-36 text-center text-on-surface-variant"
                >
                  <div className="flex flex-col items-center justify-center gap-2 py-6">
                    <Inbox className="w-8 h-8 text-on-surface-variant/50" />
                    <span className="text-sm font-medium">{emptyMessage}</span>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination Footer */}
      {showPagination && !isLoading && (
        <DataTablePagination table={table} totalRows={totalCount} />
      )}
    </div>
  );
}

export { DataTableColumnHeader, DataTablePagination };
export { defaultTableFeatures, type DefaultTableFeatures } from "./features";
export type {
  DataTableColumnDef,
  DataTableColumn,
  DataTableInstance,
} from "./types";
export { createColumnHelper } from "@tanstack/react-table";
