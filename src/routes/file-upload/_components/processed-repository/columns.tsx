import type { LearningMaterial } from "#types/learning-materials";
import {
  DataTableColumnHeader,
  createColumnHelper,
  type DefaultTableFeatures,
} from "#components/organisms/data-table/index";
import { FileText, BookOpen, Download, Trash } from "lucide-react";
import { DocumentList } from "../../../../gen/models/DocumentList";
import { format } from "date-fns";
import { convertToMB } from "#lib/utils";

export interface CreateLearningMaterialsColumnsProps {
  onOpen?: (item: LearningMaterial) => void;
  onRegenerate?: (item: LearningMaterial) => void;
  onDownload?: (item: LearningMaterial) => void;
}

const columnHelper = createColumnHelper<DefaultTableFeatures, DocumentList>();

export function createLearningMaterialsColumns({
  onOpen,
  onDownload,
}: CreateLearningMaterialsColumnsProps = {}) {
  return columnHelper.columns([
    columnHelper.accessor("filename", {
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title="Document Name & Metadata"
        />
      ),
      cell: ({ row }) => {
        const item = row.original;
        return (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-error-container text-on-error-container flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-semibold text-on-surface group-hover:text-primary-container transition-colors truncate">
                {item.filename}
              </span>
              <span className="text-xs text-on-surface-variant">
                {item.total_page} Pages • {convertToMB(item.file_size)}MB •
                Uploaded {format(item.uploaded_date, "MM/dd/yyyy")}
              </span>
            </div>
          </div>
        );
      },
    }),

    columnHelper.accessor("status", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Status" />
      ),
      cell: ({ row }) => {
        if (row.original.status == "success") {
          return (
            <div className="px-2 bg-green-500 text-white inline-block rounded-md">
              <span className="text-xs">Success</span>
            </div>
          );
        }
        return (
          <div className="px-2 bg-red-500 text-white inline-block rounded-md">
            <span className="text-xs">{row.original.status}</span>
          </div>
        );
      },
    }),

    columnHelper.display({
      id: "actions",
      header: () => (
        <div className="text-right text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
          Actions
        </div>
      ),
      cell: ({ row }) => {
        const item = row.original;
        return (
          <div className="flex items-center justify-end gap-1">
            <button
              type="button"
              // onClick={() => onOpen?.(item)}
              className="h-8 px-2.5 rounded-lg bg-primary-fixed text-primary-container hover:bg-primary-container hover:text-white text-xs font-semibold flex items-center gap-1 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Open</span>
            </button>

            <button
              type="button"
              // onClick={() => onDownload?.(item)}
              className="p-1.5 rounded-lg hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors"
              title="Download Document"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="p-1.5 rounded-lg hover:bg-red-500 text-on-surface-variant hover:text-white transition-colors"
              title="More options"
            >
              <Trash className="w-4 h-4" />
            </button>
          </div>
        );
      },
    }),
  ]);
}
