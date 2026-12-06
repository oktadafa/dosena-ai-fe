import { create } from "zustand";
import type { PipelineItem, ProcessingOption } from "#types/learning-materials";
import { INITIAL_PIPELINE_ITEMS } from "#constants/learning-materials";

export interface FileUploadState {
  pipeline: PipelineItem[];
  isPaused: boolean;
  options: ProcessingOption;
  addPipelineItems: (items: PipelineItem[]) => void;
  updatePipelineItem: (id: string, updates: Partial<PipelineItem>) => void;
  removePipelineItem: (id: string) => void;
  clearPipeline: () => void;
  togglePause: () => void;
  setOptions: (options: Partial<ProcessingOption>) => void;
}

export const useFileUploadStore = create<FileUploadState>((set) => ({
  pipeline: INITIAL_PIPELINE_ITEMS,
  isPaused: false,
  options: {
    checkpoints: true,
    glossary: true,
    quiz: false,
  },
  addPipelineItems: (newItems) =>
    set((state) => ({ pipeline: [...newItems, ...state.pipeline] })),
  updatePipelineItem: (id, updates) =>
    set((state) => ({
      pipeline: state.pipeline.map((item) =>
        item.id === id ? { ...item, ...updates } : item,
      ),
    })),
  removePipelineItem: (id) =>
    set((state) => ({
      pipeline: state.pipeline.filter((item) => item.id !== id),
    })),
  clearPipeline: () => set({ pipeline: [] }),
  togglePause: () => set((state) => ({ isPaused: !state.isPaused })),
  setOptions: (newOptions) =>
    set((state) => ({
      options: { ...state.options, ...newOptions },
    })),
}));
