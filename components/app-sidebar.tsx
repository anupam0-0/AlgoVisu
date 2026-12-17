"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  Compass,
  FolderTree,
  GitBranch,
  Layers,
  Search,
  Sparkles,
  Workflow,
  X,
} from "lucide-react";
import { NAV_SECTIONS, type CategoryId } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<CategoryId, React.ReactNode> = {
  overview: <Compass className="h-3.5 w-3.5" />,
  linear: <Layers className="h-3.5 w-3.5" />,
  "non-linear": <GitBranch className="h-3.5 w-3.5" />,
  algorithms: <Workflow className="h-3.5 w-3.5" />,
  applications: <Sparkles className="h-3.5 w-3.5" />,
};

interface AppSidebarProps {
  onNavigate?: () => void;
  className?: string;
}

export function AppSidebar({ onNavigate, className = "" }: AppSidebarProps) {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});

  const toggleSection = (id: string) => {
    setCollapsedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return NAV_SECTIONS;
    return NAV_SECTIONS.map((section) => ({
      ...section,
      items: section.items.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.shortTitle.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.topics?.some((t) => t.toLowerCase().includes(q))
      ),
    })).filter((section) => section.items.length > 0);
  }, [query]);

  return (
    <aside
      className={cn(
        "flex h-full flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border select-none",
        className
      )}
    >
      {/* Brand Header */}
      <div className="flex h-14 items-center justify-between px-4 border-b border-sidebar-border shrink-0">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-2.5 font-bold tracking-tight text-lg text-sidebar-foreground hover:opacity-85 transition-opacity"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground text-xs font-extrabold shadow-sm">
            V
          </span>
          <span>VTRACE</span>
        </Link>
        <Link
          href="/visualizers"
          onClick={onNavigate}
          className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-sidebar-accent text-sidebar-accent-foreground hover:bg-primary/15 transition-colors"
        >
          Hub
        </Link>
      </div>

      {/* Quick Filter */}
      <div className="p-2.5 border-b border-sidebar-border shrink-0">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter..."
            aria-label="Filter visualizers"
            className="w-full h-8 pl-8 pr-7 text-xs rounded-md bg-background border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Hierarchy Navigation */}
      <nav
        aria-label="Visualizer Navigation"
        className="flex-1 overflow-y-auto px-2.5 py-2.5 space-y-3"
      >
        {filteredSections.length === 0 ? (
          <div className="px-2 py-6 text-center text-xs text-muted-foreground">
            No visualizers match &ldquo;{query}&rdquo;
          </div>
        ) : (
          filteredSections.map((section) => {
            const hasActiveItem = section.items.some((i) => i.href === pathname);
            const isCollapsed = !query && !hasActiveItem && !!collapsedSections[section.id];

            return (
              <div key={section.id} className="space-y-1">
                {/* Hierarchy Heading */}
                <button
                  type="button"
                  onClick={() => toggleSection(section.id)}
                  className="w-full flex items-center justify-between px-2 py-1.5 rounded-md text-left group hover:bg-sidebar-accent/70 transition-colors"
                >
                  <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground group-hover:text-foreground transition-colors">
                    <span className="text-muted-foreground">{CATEGORY_ICONS[section.id]}</span>
                    {section.heading}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <span className="tabular-nums opacity-70">{section.items.length}</span>
                    {isCollapsed ? (
                      <ChevronRight className="h-3.5 w-3.5" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>

                {/* Hierarchy Items */}
                {!isCollapsed && (
                  <ul className="ml-2.5 pl-2.5 border-l border-sidebar-border space-y-0.5">
                    {section.items.map((item) => {
                      const isActive = pathname === item.href;
                      return (
                        <li key={item.id}>
                          <Link
                            href={item.href}
                            onClick={onNavigate}
                            className={cn(
                              "group relative flex items-center justify-between rounded-md px-2 py-1.5 text-[13px] transition-colors",
                              isActive
                                ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                                : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                            )}
                          >
                            <span className="truncate">{item.shortTitle}</span>
                            {item.difficulty && (
                              <span
                                className={cn(
                                  "ml-2 h-1.5 w-1.5 rounded-full shrink-0",
                                  item.difficulty === "Beginner" && "bg-emerald-500",
                                  item.difficulty === "Intermediate" && "bg-amber-500",
                                  item.difficulty === "Advanced" && "bg-rose-500"
                                )}
                                title={item.difficulty}
                              />
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })
        )}
      </nav>

      {/* Sidebar Footer */}
      <div className="px-3 py-2.5 border-t border-sidebar-border text-[11px] text-muted-foreground flex items-center justify-between shrink-0">
        <span className="flex items-center gap-1.5">
          <FolderTree className="h-3.5 w-3.5 text-muted-foreground" />
          <span>26 Modules</span>
        </span>
        <div className="flex items-center gap-2" title="Difficulty legend">
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>Easy</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            <span>Med</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
            <span>Adv</span>
          </span>
        </div>
      </div>
    </aside>
  );
}
