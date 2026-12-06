import { create } from "zustand";

export interface FilterState {
  searchQuery: string;
  selectedCourse: string;
  setSearchQuery: (query: string) => void;
  setSelectedCourse: (courseCode: string) => void;
  resetFilters: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  searchQuery: "",
  selectedCourse: "ALL",
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedCourse: (courseCode) => set({ selectedCourse: courseCode }),
  resetFilters: () => set({ searchQuery: "", selectedCourse: "ALL" }),
}));

