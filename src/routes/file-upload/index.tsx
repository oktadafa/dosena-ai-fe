import { createFileRoute } from "@tanstack/react-router";
import { Header } from "./_components/header";
import { Body } from "./_components/body";
import { useUploadStream } from "./_hooks/use-upload-stream";
import { useEffect } from "react";

export const Route = createFileRoute("/file-upload/")({
  component: RouteComponent,
});

function RouteComponent() {
  // SSE stream with automatic close on BE completion to prevent reconnect loops
  // useUploadStream({
  //   url: "http://localhost:8000/api/v1/test/stream",
  // });
  // useEffect(() => {
  //   const eventSource = new EventSource(
  //     "http://localhost:8000/api/v1/test/stream",
  //   );

  //   eventSource.onopen = () => {
  //     console.log("🟢 SSE Opened");
  //   };

  //   // 1. Listen for standard "message" items
  //   eventSource.addEventListener("message", (event) => {
  //     console.log("📩 Data:", JSON.parse(event.data));
  //     const status = JSON.parse(event.data).event;
  //     if (status == "close") {
  //       eventSource.close();
  //     }
  //   });

  //   // 2. Listen specifically for the "close" event type sent by FastAPI
  //   eventSource.addEventListener("close", (event) => {
  //     if (event.data === "end_of_stream") {
  //       console.log(
  //         "🛑 Server completed work. Stopping reconnect loop permanently.",
  //       );
  //       eventSource.close(); // 👈 THIS kills the browser retry behavior!
  //     }
  //   });

  //   eventSource.onerror = (error) => {
  //     // If the network actually fails or drops unexpectedly
  //     console.log("⚠️ EventSource encountered an error or dropped connection.");
  //   };

  //   return () => {
  //     console.log("🧹 Cleanup on unmount");
  //     eventSource.close();
  //   };
  // }, []);
  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
      <Header />
      <Body />
    </div>
  );
}
