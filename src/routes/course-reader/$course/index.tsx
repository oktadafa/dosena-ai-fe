import { createFileRoute } from "@tanstack/react-router";
import { Header } from "./_components/header";
import { Card } from "#components/ui/card";
import { Badge } from "#components/ui/badge";
import { Button } from "#components/ui/button";
import {
  ArrowRight,
  ArrowRightIcon,
  CheckCircleIcon,
  CircleSmall,
  Clock,
  DownloadIcon,
  FileIcon,
  FileQuestionMarkIcon,
  FilesIcon,
  Lock,
  PlusIcon,
  Scroll,
  SquareText,
} from "lucide-react";
import { cn } from "#lib/utils";
import { Progress } from "#components/ui/progress";
import { ScrollArea } from "#components/ui/scroll-area";
import { useState } from "react";

type Status = "completed" | "ongoing" | "not-started";

type Course = {
  title: string;
  description: string;
  totalPages: number;
  totalQuizzes: number;
  status: Status;
  completedAt?: string;
  currentPage?: number;
  percentageCompleted?: number;
  lastAccessed?: string;
  slug: string; // maximal 3 kata
};

const dataDummy: Course[] = [
  {
    title: "Foundations Of Deep Learning & Backpropagation",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus soluta reiciendis culpa amet perspiciatis omnis officia earum neque! Blanditiis praesentium nisi facilis, quos hic odio.",
    totalPages: 3,
    totalQuizzes: 3,
    status: "completed",
    completedAt: "Augustus 2025",
    slug: "foundation-&-backpropagation",
  },
  {
    title: "Convolutional Neural Networks (CNNs)",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus soluta reiciendis culpa amet perspiciatis omnis officia earum neque! Blanditiis praesentium nisi facilis, quos hic odio.",
    totalPages: 5,
    totalQuizzes: 2,
    status: "ongoing",
    currentPage: 2,
    percentageCompleted: 40,
    lastAccessed: "Augustus 2025",
    slug: "convolutional-neural-networks",
  },
  {
    title: "Recurrent Neural Networks (RNNs) & LSTMs",
    description:
      "Explore sequential data modeling using RNNs, vanishing gradient mitigation, and gated architectures such as LSTM and GRU.",
    totalPages: 6,
    totalQuizzes: 3,
    status: "not-started",
    slug: "recurrent-neural-networks",
  },
  {
    title: "Attention Mechanisms & Transformer Architecture",
    description:
      "Understand scaled dot-product attention, multi-head self-attention, positional encoding, and modern transformer blocks.",
    totalPages: 8,
    totalQuizzes: 4,
    status: "not-started",
    slug: "attention-and-transformers",
  },
  {
    title: "Generative Adversarial Networks (GANs)",
    description:
      "Learn adversarial training dynamics between generators and discriminators, mode collapse, and Wasserstein GANs.",
    totalPages: 5,
    totalQuizzes: 2,
    status: "not-started",
    slug: "generative-adversarial-networks",
  },
  {
    title: "Variational Autoencoders & Latent Spaces",
    description:
      "Dive into probabilistic generative modeling, the reparameterization trick, ELBO optimization, and structured latent representations.",
    totalPages: 4,
    totalQuizzes: 2,
    status: "not-started",
    slug: "variational-autoencoders",
  },
  {
    title: "Self-Supervised & Contrastive Learning",
    description:
      "Study representation learning without labeled data through pretext tasks, contrastive losses, and masked modeling.",
    totalPages: 6,
    totalQuizzes: 3,
    status: "not-started",
    slug: "self-supervised-learning",
  },
  {
    title: "Deep Reinforcement Learning Fundamentals",
    description:
      "Cover Markov decision processes, Deep Q-Networks, policy gradients, and actor-critic methods for sequential decision making.",
    totalPages: 7,
    totalQuizzes: 3,
    status: "not-started",
    slug: "deep-reinforcement-learning",
  },
  {
    title: "Graph Neural Networks (GNNs)",
    description:
      "Master message passing frameworks, Graph Convolutional Networks, and Graph Attention Networks for non-Euclidean data.",
    totalPages: 5,
    totalQuizzes: 2,
    status: "not-started",
    slug: "graph-neural-networks",
  },
  {
    title: "Model Optimization, Pruning & Quantization",
    description:
      "Apply post-training quantization, knowledge distillation, and structured pruning to deploy efficient neural networks at scale.",
    totalPages: 4,
    totalQuizzes: 2,
    status: "not-started",
    slug: "model-optimization",
  },
];

const slugFormatter = (slug: string) => {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export const Route = createFileRoute("/course-reader/$course/")({
  component: RouteComponent,
});
function RouteComponent() {
  const [filter, setFilter] = useState<Status | "all">("all");
  const filterDataDummy = dataDummy.filter((course) => {
    if (filter === "all") return true;
    return course.status === filter;
  });
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12">
          <Card className="px-4 py-6">
            <Badge>COURSE SYLLABUS</Badge>
            <div className="flex">
              <div>
                <p className="text-3xl font-semibold">
                  CS-401: Advanced Machine Learning & Neural Nets
                </p>
                <span className="text-gray-500">
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Recusandae quisquam blanditiis excepturi laborum deserunt, non
                  et. Minus repellendus quis accusantium esse, hic vero cum
                  harum doloribus sapiente cumque ipsam maxime laudantium eum
                  nostrum doloremque, natus delectus adipisci consequatur sit
                  ea!
                </span>
                <div className="flex items-center gap-1 mt-4 text-gray-500">
                  <FileIcon /> 18 Modules
                </div>
              </div>
              <div className="flex flex-col gap-2 ml-auto">
                <Button>
                  <DownloadIcon /> Download Syllabus
                </Button>
                <Button variant="ghost" className="border border-gray-300">
                  <PlusIcon /> Add to Favorites
                </Button>
              </div>
            </div>
          </Card>
        </div>
        <div className="col-span-8 ">
          <Card className="px-4 py-2">
            <div className="flex items-center justify-between gap-4">
              <p className="text-2xl font-semibold">
                Course Modules (5 Modules)
              </p>
              <span className="flex items-center gap-2 ">
                <span className="text-gray-500 font-semibold">Filters:</span>{" "}
                <div className="flex items-center gap-2">
                  <Badge
                    className={cn(
                      "rounded-sm h-6 px-3 text-black bg-white border border-gray-300 cursor-pointer",
                      {
                        "bg-primary/10 text-primary": filter === "all",
                      },
                    )}
                    onClick={() => setFilter("all")}>
                    All
                  </Badge>
                  <Badge
                    className={cn(
                      "rounded-sm h-6 px-3 text-black bg-white border border-gray-300 cursor-pointer",
                      {
                        "bg-primary/10 text-primary": filter === "completed",
                      },
                    )}
                    onClick={() => setFilter("completed")}>
                    Completed
                  </Badge>{" "}
                  <Badge
                    className={cn(
                      "rounded-sm h-6 px-3 text-black bg-white border border-gray-300 cursor-pointer",
                      {
                        "bg-primary/10 text-primary": filter === "ongoing",
                      },
                    )}
                    onClick={() => setFilter("ongoing")}>
                    On Going
                  </Badge>{" "}
                  <Badge
                    className={cn(
                      "rounded-sm h-6 px-3 text-black bg-white border border-gray-300 cursor-pointer",
                      {
                        "bg-primary/10 text-primary": filter === "not-started",
                      },
                    )}
                    onClick={() => setFilter("not-started")}>
                    Not Started
                  </Badge>
                </div>
              </span>
            </div>
          </Card>
          <div className="flex flex-col gap-6 mt-6 ">
            {filterDataDummy.map((course, index) => (
              <Card
                id={course.slug}
                className={cn(
                  "px-4 py-4 flex flex-col gap-4 before:content-['']  before:w-2 before:inset-0 before:absolute before:rounded-l-md relative hover:shadow-md",
                  course.status === "completed" && "before:bg-green-500",
                  course.status === "ongoing" && "before:bg-primary",
                  course.status === "not-started" && "before:bg-gray-300",
                )}>
                <div className="flex items-center justify-between gap-4 ">
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        "bg-green-200 text-2xl font-semibold  py-1 px-3 rounded-md",
                        course.status === "completed" &&
                          "bg-green-100 text-green-700",
                        course.status === "ongoing" &&
                          "bg-primary/10 text-primary",
                        course.status === "not-started" &&
                          "bg-gray-100 text-gray-400",
                      )}>
                      {index + 1}
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="flex">
                        <div
                          className={cn(
                            course.status === "completed" &&
                              "bg-green-100 text-green-700",
                            course.status === "ongoing" &&
                              "bg-primary/10 text-primary",
                            course.status === "not-started" &&
                              "bg-gray-100 text-gray-700",
                            "text-xs flex justify-between gap-x-1  font-semibold py-1 px-3 rounded-md",
                          )}>
                          {course.status === "completed" && (
                            <CheckCircleIcon
                              size={16}
                              className="text-green-700"
                            />
                          )}
                          {course.status === "ongoing" && (
                            <CircleSmall
                              size={16}
                              className="text-primary fill-primary"
                            />
                          )}
                          {course.status === "not-started" && (
                            <Clock size={16} className="text-gray-700" />
                          )}
                          {course.status.toUpperCase()}
                        </div>
                      </div>
                      <div>
                        <p className="text-2xl font-semibold">{course.title}</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    {course.status == "completed" && (
                      <Button variant={"secondary"} className=" rounded-md">
                        Review Syllabus & Notes
                      </Button>
                    )}

                    {course.status == "ongoing" && (
                      <Button className=" rounded-md">
                        Continue Learning <ArrowRight size={16} />
                      </Button>
                    )}
                  </div>
                </div>
                <div>
                  <p className="text-gray-500">{course.description}</p>
                </div>
                {course.status != "ongoing" && (
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 text-gray-500">
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <FilesIcon size={18} /> {course?.totalPages || 0} Pages
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <FileQuestionMarkIcon size={18} />{" "}
                        {course?.totalQuizzes || 0} Quizzes
                      </div>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">
                        Completed {course?.completedAt || "N/A"}
                      </span>
                    </div>
                  </div>
                )}

                {course.status == "ongoing" && (
                  <div className="p-3">
                    <div className="p-4 bg-gray-100 rounded-md flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <p>Currently at: Page 0 of 20</p>
                        <span>33% Completed</span>
                      </div>
                      <Progress value={33} className="bg-gray-300" />
                      <span>
                        Section: 4.2 Lorem ipsum dolor sit amet consectetur
                        adipisicing elit.
                      </span>
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
        <div className="col-span-4 ">
          <Card className="px-4 py-4 flex flex-col gap-4 sticky top-20">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-gray-500 font-semibold">
                <SquareText />
                MODULE DIRECTORY JUMP
              </div>
              <span className="text-primary font-semibold">5 Modules</span>
            </div>
            <ScrollArea className="h-50">
              {dataDummy.map((course, index) => (
                <a href={`#${course.slug}`} key={course.slug}>
                  <div
                    className={cn(
                      "flex items-center justify-between p-2",
                      course.status != "not-started" &&
                        "hover:bg-slate-400/20 cursor-pointer rounded-sm",
                    )}>
                    <div className="flex items-center gap-3  font-semibold">
                      <span
                        className={cn(
                          "font-semibold w-7  flex justify-center items-center h-7 rounded-full",
                          course.status === "completed" &&
                            "bg-green-100 text-green-700",
                          course.status === "ongoing" &&
                            "bg-primary/10 text-primary",
                          course.status === "not-started" &&
                            "bg-gray-100 text-gray-400",
                        )}>
                        {index + 1}
                      </span>
                      <span
                        className={cn(
                          course.status == "not-started" && "text-gray-400",
                        )}>
                        {slugFormatter(course.slug)}
                      </span>
                    </div>
                    {course.status == "completed" && (
                      <CheckCircleIcon size={18} className="text-green-700" />
                    )}
                    {course.status == "ongoing" && (
                      <Button className="rounded-sm" size="xs">
                        Active
                      </Button>
                    )}
                    {course.status == "not-started" && (
                      <Lock size={18} className="text-gray-400" />
                    )}
                  </div>
                </a>
              ))}
            </ScrollArea>
          </Card>
        </div>
      </div>
    </div>
  );
}
