import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "#components/ui/sidebar";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import {
  LayoutGrid,
  FolderKanban,
  BookOpen,
  BarChart3,
  Settings,
  HelpCircle,
  PieChart,
} from "lucide-react";
import logoImg from "../../../assets/learnflow-logo.png";

const mainNavItems = [
  {
    title: "Dashboard & Progress",
    url: "/",
    icon: LayoutGrid,
  },
  {
    title: "Upload & Documents",
    url: "/file-upload/",
    icon: FolderKanban,
  },
  {
    title: "Course Reader",
    url: "/course-reader",
    icon: BookOpen,
  },
  {
    title: "Student Analytics",
    url: "/analytics",
    icon: BarChart3,
  },
];

const secondaryNavItems = [
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
  {
    title: "Help & Support",
    url: "/support",
    icon: HelpCircle,
  },
];

export const AppSidebar = () => {
  const navigate = useNavigate();
  const currentPath = useRouterState({ select: (s) => s.location.pathname });

  const isItemActive = (url: string) => {
    if (url === "/") {
      return currentPath === "/";
    }
    const cleanUrl = url.replace(/\/$/, "");
    const cleanCurrent = currentPath.replace(/\/$/, "");
    return cleanCurrent === cleanUrl || cleanCurrent.startsWith(cleanUrl);
  };

  return (
    <Sidebar collapsible="icon" className="border-r border-border/40 bg-surface-container-lowest">
      {/* Header with Logo */}
      <SidebarHeader className="p-4 border-b border-border/30">
        <div className="flex items-center gap-3">
          <img
            src={logoImg}
            alt="LearnFlow Logo"
            className="h-8 w-auto object-contain shrink-0"
          />
          <div className="flex flex-col group-data-[collapsible=icon]:hidden min-w-0">
            <span className="text-lg font-bold tracking-tight text-on-surface leading-snug">
              LearnFlow
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-secondary">
              LMS Studio
            </span>
          </div>
        </div>
      </SidebarHeader>

      {/* Main Core Navigation */}
      <SidebarContent className="px-2 py-3">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[11px] font-semibold uppercase tracking-wider text-outline-stitch px-3 mb-1 group-data-[collapsible=icon]:hidden">
            Core Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {mainNavItems.map((item) => {
                const active = isItemActive(item.url);
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      tooltip={item.title}
                      isActive={active}
                      onClick={() => navigate({ to: item.url })}
                      className={`h-10 px-3 rounded-lg text-xs md:text-sm font-medium transition-colors ${
                        active
                          ? "bg-primary-container text-on-primary font-semibold shadow-xs hover:bg-primary-container hover:text-on-primary"
                          : "text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
                      }`}
                    >
                      <item.icon className={`w-4 h-4 shrink-0 ${active ? "text-on-primary" : "text-on-surface-variant"}`} />
                      <span className="group-data-[collapsible=icon]:hidden">
                        {item.title}
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Footer with Storage Quota Card & Secondary Links */}
      <SidebarFooter className="p-3 border-t border-border/30 flex flex-col gap-3">
        {/* Storage Quota Card */}
        <div className="bg-surface-container-low rounded-xl p-3 border border-border/40 group-data-[collapsible=icon]:hidden">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-on-surface">
              <PieChart className="w-3.5 h-3.5 text-primary-container" />
              <span>Storage Quota</span>
            </div>
            <span className="text-xs text-on-surface-variant font-medium">49%</span>
          </div>
          <div className="w-full bg-surface-container-highest rounded-full h-1.5 overflow-hidden my-1.5">
            <div
              className="bg-tertiary h-1.5 rounded-full transition-all duration-300"
              style={{ width: "49.6%" }}
            />
          </div>
          <div className="text-[11px] text-on-surface-variant">
            12.4 GB / 25 GB used
          </div>
        </div>

        {/* Secondary Navigation */}
        <SidebarMenu className="gap-1">
          {secondaryNavItems.map((item) => {
            const active = isItemActive(item.url);
            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  tooltip={item.title}
                  isActive={active}
                  onClick={() => navigate({ to: item.url })}
                  className="h-9 px-3 rounded-lg text-xs font-medium text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors"
                >
                  <item.icon className="w-4 h-4 shrink-0 text-on-surface-variant" />
                  <span className="group-data-[collapsible=icon]:hidden">
                    {item.title}
                  </span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
};
