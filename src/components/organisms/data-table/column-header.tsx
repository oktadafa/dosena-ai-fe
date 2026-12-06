import type { RowData } from "@tanstack/react-table";
import type { DataTableColumn } from "./types";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { cn } from "cn";

export interface DataTableColumnHeaderProps<TData extends RowData, TValue>
  extends React.HTMLAttributes<HTMLDivElement> {
  column: DataTableColumn<TData, TValue>;
  title: string;
}

export function DataTableColumnHeader<TData extends RowData, TValue>({
  column,
  title,
  className,
}: DataTableColumnHeaderProps<TData, TValue>) {
  if (!column.getCanSort()) {
    return (
      <div className={cn("text-xs font-semibold uppercase tracking-wider text-on-surface-variant", className)}>
        {title}
      </div>
    );
  }

  const isSorted = column.getIsSorted();

  return (
    <button
      type="button"
      onClick={() => column.toggleSorting(isSorted === "asc")}
      className={cn(
        "flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-on-surface-variant hover:text-on-surface transition-colors select-none -ml-1 px-1 py-0.5 rounded",
        className
      )}
    >
      <span>{title}</span>
      {isSorted === "desc" ? (
        <ArrowDown className="w-3.5 h-3.5 text-primary-container" />
      ) : isSorted === "asc" ? (
        <ArrowUp className="w-3.5 h-3.5 text-primary-container" />
      ) : (
        <ArrowUpDown className="w-3.5 h-3.5 opacity-50" />
      )}
    </button>
  );
}
