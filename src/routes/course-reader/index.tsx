import { createFileRoute } from "@tanstack/react-router";
import { Header } from "./_components/header";
import { Card } from "#components/ui/card";
import { Input } from "#components/ui/input";
import {
  ArrowRightIcon,
  CircleCheckIcon,
  FileIcon,
  Search,
  XIcon,
} from "lucide-react";
import { Badge } from "#components/ui/badge";
import { Button } from "#components/ui/button";
import { ChartConfig, ChartContainer } from "#components/ui/chart";
import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  PolarRadiusAxis,
  Label,
} from "recharts";
import { Separator } from "#components/ui/separator";

export const Route = createFileRoute("/course-reader/")({
  component: RouteComponent,
});

const chartData = [{ browser: "safari", visitors: 40, fill: "#22c55e" }];

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  safari: {
    label: "Safari",
    color: "#22c55e",
  },
} satisfies ChartConfig;
function RouteComponent() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
      <Header />
      <div className="grid grid-cols-12 gap-6">
        <Card className="col-span-12 px-4">
          <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-2">
            <Search color="gray" />
            <Input
              placeholder="Search courses..."
              className="bg-transparent ring-0 outline-0 border-0 focus:ring-0 focus:outline-0 focus:border-0 focus-within:ring-0 focus-within:outline-0 focus-within:border-0 focus-visible:ring-0 focus-visible:outline-0 focus-visible:border-0 "
            />
          </div>
          <div className="flex flex-wrap gap-2 mt-1">
            <Badge className="px-4 py-3">
              All Active Courses (10) <XIcon />
            </Badge>
            <Badge className="px-4 py-3" variant="secondary">
              Software Engineering (1) <XIcon />
            </Badge>
            <Badge className="px-4 py-3" variant="secondary">
              AI & Machine Learning (2) <XIcon />
            </Badge>
            <Badge className="px-4 py-3" variant="secondary">
              Networking & Cloud (3) <XIcon />
            </Badge>
          </div>
        </Card>
        <div className="col-span-8 space-y-4">
          {Array.from({ length: 10 }).map((_, index) => (
            <Card className="col-span-12 px-4" key={index}>
              <div className="flex justify-between gap-2">
                <Badge className="bg-primary/20 text-black/60">
                  Software Engineering
                </Badge>
                <div className="text-muted-foreground text-xs font-medium mt-1 flex gap-2">
                  <span>18 Modules</span> &<span>18 Pdf</span>
                </div>
              </div>
              <div className="flex  justify-between items-start">
                <div>
                  <p className="text-2xl font-semibold">
                    CS-401: Advanced Software Engineering
                  </p>
                  <p className="text-sm text-muted-foreground max-w-150">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Asperiores provident esse nihil error dolore quas, enim sint
                    et aliquam suscipit deleniti maxime odio excepturi fugiat,
                  </p>
                </div>
                <div className="flex flex-col items-center shrink-0">
                  <p className="text-xs font-medium text-muted-foreground mb-1">
                    Course Progresss
                  </p>
                  <div className="flex flex-col items-center">
                    <div className="w-20 h-20">
                      <ChartContainer
                        config={chartConfig}
                        className="mx-auto aspect-square w-full h-full">
                        <RadialBarChart
                          data={chartData}
                          startAngle={90}
                          endAngle={-270}
                          innerRadius={27}
                          outerRadius={35}>
                          <PolarAngleAxis
                            type="number"
                            domain={[0, 100]}
                            angleAxisId={0}
                            tick={false}
                          />
                          <RadialBar
                            dataKey="visitors"
                            background={{ fill: "#e5e7eb" }}
                            cornerRadius={10}
                          />
                          <PolarRadiusAxis
                            tick={false}
                            tickLine={false}
                            axisLine={false}>
                            <Label
                              content={({ viewBox }) => {
                                if (
                                  viewBox &&
                                  "cx" in viewBox &&
                                  "cy" in viewBox
                                ) {
                                  return (
                                    <text
                                      x={viewBox.cx}
                                      y={viewBox.cy}
                                      textAnchor="middle"
                                      dominantBaseline="middle">
                                      <tspan
                                        x={viewBox.cx}
                                        y={viewBox.cy}
                                        className="fill-foreground text-xs font-bold">
                                        {chartData[0].visitors.toLocaleString()}
                                        %
                                      </tspan>
                                    </text>
                                  );
                                }
                              }}
                            />
                          </PolarRadiusAxis>
                        </RadialBarChart>
                      </ChartContainer>
                    </div>
                    <div className="text-xs font-medium text-muted-foreground mt-1">
                      <span>4 / 5 Modules Done</span>
                    </div>
                  </div>
                </div>
              </div>
              <Separator />
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-6 text-xs font-medium ">
                  <span className="flex items-center gap-1">
                    <FileIcon /> 5 Modules Total
                  </span>
                  <span className="flex items-center gap-1">
                    <CircleCheckIcon /> 4 Completed
                  </span>
                  <span className="flex items-center gap-1">
                    <XIcon /> 12 Checkpoints Quizzess
                  </span>
                </div>
                <div>
                  <Button className="mt-4">Quick Reader</Button>
                  <Button variant="secondary" className="mt-4 ml-2">
                    View Modules
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="col-span-4">
          <Card className="col-span-12 px-4">
            <p className="text-lg font-semibold">Recently Read</p>
            <div className="flex flex-col gap-4">
              <div className="bg-slate-100 rounded-lg p-4 ">
                <div className="flex items-start gap-4">
                  <div className="w-30 h-27 bg-slate-300 rounded-lg mb-2"></div>

                  <div className="flex flex-col gap-1">
                    <p className="font-medium  text-slate-500">
                      CS-401: Module 4
                    </p>
                    <p className=" text-lg font-semibold text-black">
                      Object Oriented Programming
                    </p>
                    <p className="text-slate-500 text-sm">
                      Page 13 of 20 &bull; Last Read 25 m ago{" "}
                    </p>
                  </div>
                </div>

                <Button className="w-full rounded-md mt-3">
                  Resume Read Course
                </Button>
              </div>
              <div className="bg-slate-100 rounded-lg p-4 ">
                <div className="flex items-start gap-4">
                  <div className="w-15 h-15 bg-slate-300 rounded-lg mb-2"></div>

                  <div className="flex flex-col gap-1">
                    <p className="font-medium  text-black">CS-401: Module 4</p>
                    <p className="text-slate-500 text-sm">
                      Page 13 of 20 &bull; Last Read Yesterday
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    className="my-auto bg-white rounded-md">
                    <ArrowRightIcon />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
