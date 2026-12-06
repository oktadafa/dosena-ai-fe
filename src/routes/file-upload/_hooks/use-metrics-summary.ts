import { useQuery } from "@tanstack/react-query";
import { INITIAL_METRICS_DATA } from "#constants/learning-materials";
import type { MetricCardData } from "#types/learning-materials";

export function useMetricsSummary() {
  return useQuery<MetricCardData[]>({
    queryKey: ["metrics-summary"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 50));
      return INITIAL_METRICS_DATA;
    },
  });
}

