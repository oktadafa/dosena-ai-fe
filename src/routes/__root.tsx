import * as React from "react";
import { Outlet, createRootRoute, useNavigate } from "@tanstack/react-router";
import {
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
} from "#components/ui/sidebar";
import { TooltipProvider } from "#components/ui/tooltip";
import { AppSidebar } from "#components/organisms/app-sidebar/index";
import { Search, UploadCloud, Bell } from "lucide-react";
import avatarImg from "../assets/avatar.png";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  const navigate = useNavigate();

  return (
    <React.Fragment>
      <TooltipProvider>
        <div className="w-full min-h-screen bg-surface">
          <SidebarProvider>
            <AppSidebar />
            <SidebarInset className="bg-surface min-h-screen flex flex-col">
              {/* Top Navigation Header matching Stitch design */}
              <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between gap-4 border-b border-border/40 bg-surface-container-lowest/85 px-4 sm:px-6 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <SidebarTrigger className="text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors" />
                  <div className="relative w-64 md:w-80 lg:w-96 hidden sm:flex items-center">
                    <Search className="w-4 h-4 absolute left-3 text-on-surface-variant pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Search courses, PDF materials, notes..."
                      className="w-full h-9 pl-9 pr-3 bg-surface-container-low rounded-lg text-xs text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary-container border border-border/30"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate({ to: "/file-upload/" })}
                    className="h-9 px-3 rounded-lg bg-primary-container text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs hover:opacity-95 transition-opacity"
                  >
                    <UploadCloud className="w-4 h-4" />
                    <span>+ Upload PDF</span>
                  </button>

                  <div className="h-6 w-px bg-surface-container-high hidden sm:block" />

                  <button
                    type="button"
                    className="relative h-9 w-9 flex items-center justify-center rounded-lg hover:bg-surface-container-low text-on-surface-variant hover:text-on-surface transition-colors"
                    aria-label="Notifications"
                  >
                    <Bell className="w-4 h-4" />
                    <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive ring-2 ring-surface-container-lowest" />
                  </button>

                  <div className="flex items-center gap-2.5 pl-1 sm:border-l sm:border-border/40">
                    <img
                      src={avatarImg}
                      alt="Dr. Elena Vance"
                      className="w-8 h-8 rounded-full object-cover ring-1 ring-border/50"
                    />
                    <div className="hidden md:flex flex-col text-left">
                      <span className="text-xs font-semibold text-on-surface leading-tight">
                        Dr. Elena Vance
                      </span>
                      <span className="text-[10px] text-on-surface-variant">
                        Lead Instructor / Admin
                      </span>
                    </div>
                  </div>
                </div>
              </header>

              {/* Main Content Area */}
              <div className="w-full flex-1 py-6">
                <Outlet />
              </div>
            </SidebarInset>
          </SidebarProvider>
        </div>
      </TooltipProvider>
    </React.Fragment>
  );
}
