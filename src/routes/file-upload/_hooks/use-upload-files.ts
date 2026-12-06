import { useCallback } from "react";
import { useUploadDocument } from "../../../gen/hooks/documents/useUploadDocument";
import { useFileUploadStore } from "#store/file-upload.store";
import type { PipelineItem } from "#types/learning-materials";

export function useUploadFiles() {
  const uploadMutation = useUploadDocument();
  const addPipelineItems = useFileUploadStore((s) => s.addPipelineItems);
  const updatePipelineItem = useFileUploadStore((s) => s.updatePipelineItem);

  const uploadFiles = useCallback(
    (files: File[]) => {
      const newItems: PipelineItem[] = files.map((file, idx) => ({
        id: `pipe-${Date.now()}-${idx}`,
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        course: "General Upload",
        status: "Uploading & indexing with Gemini embeddings...",
        progress: 20,
        color: "primary",
      }));

      addPipelineItems(newItems);

      files.forEach((file, index) => {
        const item = newItems[index];

        uploadMutation.mutate(
          {
            body: {
              file,
            },
          },
          {
            onSuccess: (response) => {
              updatePipelineItem(item.id, {
                status: `Indexed ${response.data?.total_pages ?? "all"} pages to ChromaDB`,
                progress: 100,
                color: "tertiary",
              });
            },
            onError: (error) => {
              updatePipelineItem(item.id, {
                status: `Failed: ${error.message || "Upload error"}`,
                progress: 100,
                color: "primary",
              });
            },
          }
        );
      });
    },
    [addPipelineItems, updatePipelineItem, uploadMutation]
  );

  return {
    uploadFiles,
    isUploading: uploadMutation.isPending,
  };
}

