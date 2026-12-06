import React, { useMemo } from "react";
import { Search, SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { DataTable } from "#components/organisms/data-table/index";
import { createLearningMaterialsColumns } from "./columns";
import { useRepositoryMaterials } from "../../_hooks/use-repository-materials";
import { useFilterStore } from "#store/filter.store";
import { DEFAULT_COURSE_FILTERS } from "#constants/learning-materials";
import type { LearningMaterial } from "#types/learning-materials";

export interface ProcessedRepositoryProps {
  className?: string;
  onOpenDocument?: (item: LearningMaterial) => void;
  onRegenerateDocument?: (item: LearningMaterial) => void;
  onDownloadDocument?: (item: LearningMaterial) => void;
}

export const ProcessedRepository: React.FC<ProcessedRepositoryProps> = ({
  className,
  onOpenDocument,
  onRegenerateDocument,
  onDownloadDocument,
}) => {
  // Server state via TanStack Query custom hook
  const { data, isLoading } = useRepositoryMaterials();
  console.log(data, "test data");
  const materials = data?.data ?? [];
  // Global client state via Zustand
  const searchQuery = useFilterStore((s) => s.searchQuery);
  const setSearchQuery = useFilterStore((s) => s.setSearchQuery);

  const columns = useMemo(
    () =>
      createLearningMaterialsColumns({
        onOpen: onOpenDocument,
        onRegenerate: onRegenerateDocument,
        onDownload: onDownloadDocument,
      }),
    [onOpenDocument, onRegenerateDocument, onDownloadDocument],
  );

  return (
    <div
      className={`bg-surface-container-lowest rounded-2xl shadow-xs p-6 flex flex-col border border-border/40 ${
        className ?? ""
      }`}
    >
      <DataTable
        columns={columns}
        data={materials}
        isLoading={isLoading}
        pageSize={5}
        totalCount={materials.length}
        emptyMessage="No learning materials match your filters."
        renderToolbar={() => (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-2">
              <div className="flex flex-col">
                <h2 className="text-xl font-bold text-on-surface">
                  Historical Material Upload
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative w-64">
                  <Search className="w-4 h-4 absolute left-3 top-2.5 text-on-surface-variant pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Filter materials..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-9 pl-9 pr-3 bg-surface-container-low rounded-lg text-xs text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary-container border border-border/30"
                  />
                </div>
                <button
                  type="button"
                  className="h-9 px-3.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface text-xs font-medium flex items-center gap-1.5 transition-colors border border-border/40"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-on-surface-variant" />
                  <span>Filters</span>
                </button>
                <button
                  type="button"
                  className="h-9 px-3.5 rounded-lg bg-surface-container-low hover:bg-surface-container-high text-on-surface text-xs font-medium flex items-center gap-1.5 transition-colors border border-border/40"
                >
                  <ArrowUpDown className="w-3.5 h-3.5 text-on-surface-variant" />
                  <span>Sort by Date</span>
                </button>
              </div>
            </div>
          </div>
        )}
      />
    </div>
  );
};
