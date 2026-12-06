import React from "react";
import { RefreshCw, FileText, X, Loader2, Pause, Play } from "lucide-react";
import { useFileUploadStore } from "#store/file-upload.store";

export interface ActivePipelineProps {
  className?: string;
}

export const ActivePipeline: React.FC<ActivePipelineProps> = ({
  className,
}) => {
  // Global client state via Zustand
  const items = useFileUploadStore((s) => s.pipeline);
  const isPaused = useFileUploadStore((s) => s.isPaused);
  const removeItem = useFileUploadStore((s) => s.removePipelineItem);
  const clearAll = useFileUploadStore((s) => s.clearPipeline);
  const togglePause = useFileUploadStore((s) => s.togglePause);

  return (
    <div
      className={`bg-surface-container-lowest rounded-2xl p-6 shadow-xs flex flex-col h-full justify-between border border-border/40 ${
        className ?? ""
      }`}
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <RefreshCw className="w-4 h-4 text-primary-container" />
            <span className="text-lg font-bold text-on-surface">
              Active Pipeline
            </span>
          </div>
          <span className="inline-flex items-center rounded-full bg-secondary-container px-2.5 py-0.5 text-xs font-semibold text-on-secondary-container">
            {items.length} Processing
          </span>
        </div>
        <div className="max-h-64 overflow-y-auto">
          {items.length === 0 ? (
            <div className="py-8 text-center text-sm text-on-surface-variant">
              No active processing jobs. Upload files to get started.
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-surface-container-low rounded-xl p-3.5 flex flex-col gap-2 relative overflow-hidden border border-border/30"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-error-container text-on-error-container flex items-center justify-center shrink-0 mt-0.5">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-sm font-semibold text-on-surface truncate">
                          {item.name}
                        </span>
                        <span className="text-xs text-on-surface-variant">
                          {item.size} • {item.course}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-on-surface-variant hover:text-destructive transition-colors p-1"
                      title="Cancel upload"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1.5 text-xs">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-primary-container" />
                      <span className="text-on-surface-variant truncate font-medium">
                        {item.status}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-on-surface">
                      {item.progress}%
                    </span>
                  </div>

                  <div className="w-full bg-surface-container-highest rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        item.color === "tertiary"
                          ? "bg-tertiary"
                          : "bg-primary-container"
                      }`}
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="pt-4 flex items-center justify-end gap-2 border-t border-border/40 mt-4">
        <button
          type="button"
          onClick={clearAll}
          className="px-3 py-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low text-xs font-medium transition-colors"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={togglePause}
          className="px-3.5 py-1.5 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-xs font-semibold transition-colors flex items-center gap-1.5 border border-border/50"
        >
          {isPaused ? (
            <>
              <Play className="w-3.5 h-3.5 text-on-surface-variant" />
              <span>Resume All</span>
            </>
          ) : (
            <>
              <Pause className="w-3.5 h-3.5 text-on-surface-variant" />
              <span>Pause All</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
