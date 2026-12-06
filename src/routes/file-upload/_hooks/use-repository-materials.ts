import { useQuery } from "@tanstack/react-query";
import { useFilterStore } from "#store/filter.store";
import { INITIAL_LEARNING_MATERIALS } from "#constants/learning-materials";
import type { LearningMaterial } from "#types/learning-materials";
import { useGetDocuments } from "../../../gen/hooks";

export function useRepositoryMaterials() {
  const searchQuery = useFilterStore((s) => s.searchQuery);
  const selectedCourse = useFilterStore((s) => s.selectedCourse);

  return useGetDocuments();
}
