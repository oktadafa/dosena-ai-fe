import React from "react";
import { Dropzone } from "../dropzone";
import { ActivePipeline } from "../active-pipeline";
import { MetricsStrip } from "../metrics-strip";
import { ProcessedRepository } from "../processed-repository";

export interface BodyProps {
  className?: string;
}

export const Body: React.FC<BodyProps> = ({ className }) => {
  return (
    <div className={`flex flex-col gap-6 w-full ${className ?? ""}`}>
      {/* Top Grid: Dropzone & Active Pipeline */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 flex flex-col">
          <Dropzone />
        </div>

        <div className="xl:col-span-4 flex flex-col">
          <ActivePipeline />
        </div>
      </div>

      {/* Processed Learning Repository using TanStack React Table */}
      <ProcessedRepository />
    </div>
  );
};
