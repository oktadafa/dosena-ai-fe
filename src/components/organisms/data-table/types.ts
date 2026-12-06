import type {
  ColumnDef,
  Column,
  ReactTable,
  TableState,
  RowData,
} from "@tanstack/react-table";
import type { DefaultTableFeatures } from "./features";

export type DataTableColumnDef<TData extends RowData, TValue = unknown> = ColumnDef<
  DefaultTableFeatures,
  TData,
  TValue
>;

export type DataTableColumn<TData extends RowData, TValue = unknown> = Column<
  DefaultTableFeatures,
  TData,
  TValue
>;

export type DataTableInstance<TData extends RowData> = ReactTable<
  DefaultTableFeatures,
  TData,
  TableState<DefaultTableFeatures>
>;

