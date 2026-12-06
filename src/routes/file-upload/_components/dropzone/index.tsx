import React, { useRef, useState } from "react";
import { UploadCloud, CheckCircle2, Brain } from "lucide-react";
import { useFileUploadStore } from "#store/file-upload.store";
import { useUploadFiles } from "../../_hooks/use-upload-files";
import { MAX_UPLOAD_SIZE_MB } from "#constants/learning-materials";
import { useUploadDocument } from "../../../../gen/hooks";

export interface DropzoneProps {
  className?: string;
}

export const Dropzone: React.FC<DropzoneProps> = ({ className }) => {
  // Local micro UI state only
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Global client state via Zustand
  const options = useFileUploadStore((s) => s.options);
  const setOptions = useFileUploadStore((s) => s.setOptions);

  // API upload mutation via TanStack Query custom hook
  const { uploadFiles, isUploading } = useUploadFiles();
  const { mutate } = useUploadDocument();
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      uploadFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      uploadFiles(Array.from(e.target.files));
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
      className={`relative group bg-surface-container-lowest rounded-2xl p-8 md:p-10 shadow-xs transition-all duration-300 flex flex-col items-center justify-center text-center cursor-pointer overflow-hidden border-2 border-dashed ${
        isDragging
          ? "border-primary bg-primary-fixed/30"
          : "border-outline-variant hover:border-primary-container hover:bg-primary-fixed/20"
      } ${className ?? ""}`}
    >
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary-container/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-tertiary/5 rounded-full blur-2xl pointer-events-none" />

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf"
        multiple
        className="hidden"
        onChange={handleFileChange}
        disabled={isUploading}
      />

      <div className="w-16 h-16 rounded-2xl bg-secondary-container text-primary-container flex items-center justify-center mb-4 shadow-xs group-hover:scale-105 group-hover:bg-primary-container group-hover:text-white transition-all">
        <UploadCloud className="w-8 h-8" />
      </div>

      <div className="flex flex-col items-center max-w-lg mb-4">
        <span className="text-xl md:text-2xl font-bold text-on-surface mb-1">
          Drag and drop your PDF documents here
        </span>
        <span className="text-sm md:text-base text-on-surface-variant">
          or{" "}
          <span className="text-primary-container font-semibold underline underline-offset-2">
            Browse files
          </span>{" "}
          from your local workstation or cloud storage
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-container px-3 py-1 text-xs text-on-surface-variant font-medium">
          <CheckCircle2 className="w-3.5 h-3.5 text-tertiary" />
          PDF up to {MAX_UPLOAD_SIZE_MB}MB per file
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-container px-3 py-1 text-xs text-on-surface-variant font-medium">
          <CheckCircle2 className="w-3.5 h-3.5 text-tertiary" />
          Batch uploads supported
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-container px-3 py-1 text-xs text-on-surface-variant font-medium">
          <Brain className="w-3.5 h-3.5 text-primary-container" />
          Automatic OCR &amp; Section Extraction enabled
        </span>
      </div>
    </div>
  );
};
