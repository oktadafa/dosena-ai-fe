import React from "react";
import { FileText, Flag, HelpCircle, Users } from "lucide-react";
import { useMetricsSummary } from "../../_hooks/use-metrics-summary";
import { Skeleton } from "#components/ui/skeleton";
import type { MetricCardData } from "#types/learning-materials";

export interface MetricsStripProps {
  className?: string;
}

const getIcon = (iconName: MetricCardData["iconName"]) => {
  switch (iconName) {
    case "description":
      return <FileText className="w-6 h-6" />;
    case "flag":
      return <Flag className="w-6 h-6" />;
    case "quiz":
      return <HelpCircle className="w-6 h-6" />;
    case "group":
      return <Users className="w-6 h-6" />;
  }
};

const getBadgeStyles = (iconName: MetricCardData["iconName"]) => {
  switch (iconName) {
    case "description":
      return "bg-primary-fixed text-primary-container";
    case "flag":
      return "bg-secondary-container text-tertiary";
    case "quiz":
      return "bg-tertiary-fixed text-on-tertiary-fixed-variant";
    case "group":
      return "bg-secondary-fixed text-on-secondary-container";
  }
};

export const MetricsStrip: React.FC<MetricsStripProps> = ({ className }) => {
  // Server state via TanStack Query custom hook
  const { data: metrics, isLoading } = useMetricsSummary();

  if (isLoading || !metrics) {
    return (
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${className ?? ""}`}
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={`metric-skeleton-${i}`}
            className="bg-surface-container-lowest p-4 rounded-xl shadow-xs flex items-center gap-4 border border-border/40"
          >
            <Skeleton className="w-12 h-12 rounded-xl" />
            <div className="flex flex-col gap-1.5 flex-1">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-6 w-28" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${className ?? ""}`}
    >
      {metrics.map((metric) => (
        <div
          key={metric.id}
          className="bg-surface-container-lowest p-4 rounded-xl shadow-xs flex items-center gap-4 border border-border/40"
        >
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${getBadgeStyles(
              metric.iconName,
            )}`}
          >
            {getIcon(metric.iconName)}
          </div>
          <div className="flex flex-col">
            <span className="text-xs uppercase tracking-wider text-outline-stitch font-semibold">
              {metric.title}
            </span>
            <span className="text-2xl font-bold text-on-surface">
              {metric.value}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
