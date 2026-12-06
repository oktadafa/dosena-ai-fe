export interface LearningMaterial {
  id: string;
  name: string;
  pages: number;
  size: string;
  uploadDate: string;
  module: string;
  course: string;
  courseCode: string;
  checkpoints: number;
  flashcards: number;
  engagement: number;
}

export interface PipelineItem {
  id: string;
  name: string;
  size: string;
  course: string;
  status: string;
  progress: number;
  color: "primary" | "tertiary";
}

export interface CourseFilter {
  label: string;
  code: string;
}

export interface ProcessingOption {
  checkpoints: boolean;
  glossary: boolean;
  quiz: boolean;
}

export interface MetricCardData {
  id: string;
  title: string;
  value: string;
  iconName: "description" | "flag" | "quiz" | "group";
}

