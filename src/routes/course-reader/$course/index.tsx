import { createFileRoute } from "@tanstack/react-router";
import { Header } from "./_components/header";
import { Card } from "#components/ui/card";
import { Badge } from "#components/ui/badge";
import { Button } from "#components/ui/button";
import {
  CheckCircleIcon,
  DownloadIcon,
  FileIcon,
  FileQuestionMarkIcon,
  FilesIcon,
  PlusIcon,
  SquareText,
} from "lucide-react";

export const Route = createFileRoute("/course-reader/$course/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
      {/* <Header /> */}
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
        <div className="col-span-8">
          <Card className="px-4 py-2">
            <div className="flex items-center justify-between gap-4">
              <p className="text-2xl font-semibold">
                Course Modules (5 Modules)
              </p>
              <span className="flex items-center gap-2 ">
                <span className="text-gray-500 font-semibold">Filters:</span>{" "}
                <div className="flex items-center gap-2">
                  <Badge className="rounded-sm h-6 px-3">All</Badge>
                  <Badge className="rounded-sm h-6 px-3 text-black bg-white border border-gray-300">
                    Completed
                  </Badge>{" "}
                  <Badge className="rounded-sm h-6 px-3 text-black bg-white border border-gray-300">
                    On Going
                  </Badge>{" "}
                  <Badge className="rounded-sm h-6 px-3 text-black bg-white border border-gray-300">
                    Not Started
                  </Badge>
                </div>
              </span>
            </div>
          </Card>
          <div className="flex flex-col gap-6 mt-6">
            <Card className="px-4 py-4 flex flex-col gap-4 before:content-[''] before:bg-green-500 before:w-2 before:inset-0 before:absolute before:rounded-l-md relative">
              <div className="flex items-center justify-between gap-4 ">
                <div className="flex items-center gap-4">
                  <div className="bg-green-200 text-2xl font-semibold  text-green-700 py-1 px-3 rounded-md">
                    01
                  </div>
                  <div className="flex flex-col gap-2">
                    <div className="flex">
                      <div className="bg-green-100 text-xs flex justify-between gap-x-1 text-green-700 font-semibold py-1 px-3 rounded-md">
                        <CheckCircleIcon size={16} /> Completed
                      </div>
                    </div>
                    <div>
                      <p className="text-2xl font-semibold">
                        Foundations Of Deep Learning & Backpropagation
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <Button variant={"secondary"} className=" rounded-md">
                    Review Syllabus & Notes
                  </Button>
                </div>
              </div>
              <div>
                <p className="text-gray-500">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Temporibus soluta reiciendis culpa amet perspiciatis omnis
                  officia earum neque! Blanditiis praesentium nisi facilis, quos
                  hic odio.
                </p>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 text-gray-500">
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <FilesIcon size={18} /> 3 Pages
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <FileQuestionMarkIcon size={18} /> 3 Quizzes
                  </div>
                </div>
                <div>
                  <span className="text-sm text-gray-500">
                    Completed Augustus 2025
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
        <div className="col-span-4">
          <Card className="px-4 py-4 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-gray-500 font-semibold">
                <SquareText />
                MODULE DIRECTORY JUMP
              </div>
              <span className="text-primary font-semibold">5 Modules</span>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between p-2">
                <div className="flex items-center gap-3  font-semibold">
                  <span className="font-semibold w-7  flex justify-center items-center h-7 rounded-full bg-green-300 text-green-700">
                    1
                  </span>
                  <span>Foundations & Backrpopagation</span>
                </div>
                <CheckCircleIcon size={18} className="text-green-700" />
              </div>
              <div className="flex items-center justify-between bg-primary/10 p-2 rounded-xs">
                <div className="flex items-center gap-3  font-semibold">
                  <span className="font-semibold w-7  flex justify-center items-center h-7 rounded-full bg-primary text-white">
                    2
                  </span>
                  <span>Foundations & Backrpopagation</span>
                </div>
                <Button className="rounded-sm" size="xs">
                  Active
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
