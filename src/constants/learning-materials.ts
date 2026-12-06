import type {
  CourseFilter,
  LearningMaterial,
  MetricCardData,
  PipelineItem,
} from "../types/learning-materials";

export const MAX_UPLOAD_SIZE_MB = 100;
export const ALLOWED_FILE_EXTENSIONS = [".pdf"];

export const DEFAULT_COURSE_FILTERS: CourseFilter[] = [
  { label: "All Courses (148)", code: "ALL" },
  { label: "CS-401 Machine Learning (42)", code: "CS-401" },
  { label: "CS-302 Algorithms (38)", code: "CS-302" },
  { label: "SE-210 Cloud Architecture (29)", code: "SE-210" },
  { label: "NEU-105 Cognitive Systems (19)", code: "NEU-105" },
];

export const INITIAL_PIPELINE_ITEMS: PipelineItem[] = [
  {
    id: "pipe-1",
    name: "Quantum_Computing_Principles_Ch04.pdf",
    size: "14.2 MB",
    course: "Quantum Systems 401",
    status: "Analyzing structure & checkpoints...",
    progress: 72,
    color: "primary",
  },
  {
    id: "pipe-2",
    name: "Algorithm_Design_Manual_Ch07.pdf",
    size: "28.4 MB",
    course: "Advanced Algorithms 302",
    status: "Extracting key topics & creating summary",
    progress: 45,
    color: "tertiary",
  },
];

export const INITIAL_LEARNING_MATERIALS: LearningMaterial[] = [
  {
    id: "mat-1",
    name: "Neural_Networks_Backprop_Deep_Dive.pdf",
    pages: 68,
    size: "18.2 MB",
    uploadDate: "Sep 24, 2024",
    module: "Unit 3: Optimization",
    course: "CS-401 Machine Learning",
    courseCode: "CS-401",
    checkpoints: 14,
    flashcards: 32,
    engagement: 88,
  },
  {
    id: "mat-2",
    name: "Distributed_Consensus_Raft_Paxos.pdf",
    pages: 42,
    size: "9.8 MB",
    uploadDate: "Sep 21, 2024",
    module: "Module 5: Fault Tolerance",
    course: "SE-210 Cloud Architecture",
    courseCode: "SE-210",
    checkpoints: 8,
    flashcards: 18,
    engagement: 94,
  },
  {
    id: "mat-3",
    name: "Dynamic_Programming_Greedy_Heuristics.pdf",
    pages: 110,
    size: "32.5 MB",
    uploadDate: "Sep 18, 2024",
    module: "Unit 4: Advanced Paradigms",
    course: "CS-302 Algorithms",
    courseCode: "CS-302",
    checkpoints: 22,
    flashcards: 48,
    engagement: 62,
  },
  {
    id: "mat-4",
    name: "Synaptic_Plasticity_Learning_Rules.pdf",
    pages: 34,
    size: "7.4 MB",
    uploadDate: "Sep 15, 2024",
    module: "Section 2: Biological Learning",
    course: "NEU-105 Cognitive Systems",
    courseCode: "NEU-105",
    checkpoints: 6,
    flashcards: 16,
    engagement: 79,
  },
  {
    id: "mat-5",
    name: "Kubernetes_Cluster_Security_Architecture.pdf",
    pages: 54,
    size: "15.6 MB",
    uploadDate: "Sep 10, 2024",
    module: "Unit 7: DevSecOps Infrastructure",
    course: "SE-210 Cloud Architecture",
    courseCode: "SE-210",
    checkpoints: 11,
    flashcards: 26,
    engagement: 91,
  },
];

export const INITIAL_METRICS_DATA: MetricCardData[] = [
  {
    id: "metric-1",
    title: "Total Ingested",
    value: "148 Docs",
    iconName: "description",
  },
  {
    id: "metric-2",
    title: "Active Milestones",
    value: "1,240",
    iconName: "flag",
  },
  {
    id: "metric-3",
    title: "Flashcards Created",
    value: "3,892",
    iconName: "quiz",
  },
  {
    id: "metric-4",
    title: "Avg Reading Rate",
    value: "84.2%",
    iconName: "group",
  },
];

