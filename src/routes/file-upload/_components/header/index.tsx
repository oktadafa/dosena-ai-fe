import React from "react";
import { ChevronRight, History, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";

export interface HeaderProps {
  title?: string;
  description?: string;
  onAuditLogClick?: () => void;
  onEngineClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  title = "Upload & Learning Materials Historical",
}) => {
  return (
    <div className="flex flex-col gap-2 mb-1">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-on-surface-variant font-medium"
      >
        <Link to="/" className="hover:text-primary transition-colors">
          Dashboard
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-on-surface-variant/70" />
        <span className="text-on-surface font-semibold">
          Upload &amp; Documents
        </span>
      </nav>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col max-w-3xl">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-on-surface">
            {title}
          </h1>
        </div>
      </div>
    </div>
  );
};
