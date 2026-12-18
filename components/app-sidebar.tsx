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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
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
        "flex h-full flex-col bg-sidebar/60 text-sidebar-foreground select-none",
        className
      )}
    >
      {/* Brand Header */}
      <div className="flex h-14 items-center justify-between px-4 shrink-0">
        <Link
          href="/"
          onClick={onNavigate}
          className="flex items-center gap-2.5 font-bold tracking-tight text-lg text-sidebar-foreground hover:opacity-85 transition-opacity"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground text-xs font-extrabold">
            V
          </span>
          <span>VTRACE</span>
        </Link>
        <Link href="/visualizers" onClick={onNavigate}>
          <Badge variant="secondary">Hub</Badge>
        </Link>
      </div>

      {/* Quick Filter */}
      <div className="p-2.5 shrink-0">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
          <Input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter visualizers..."
            aria-label="Filter visualizers"
            className="h-8 pl-8 pr-7 text-xs"
          />
          {query && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setQuery("")}
              aria-label="Clear filter"
              className="absolute right-0.5 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </div>

      {/* Hierarchy Navigation */}
      <ScrollArea className="flex-1 px-3 py-2">
        <nav aria-label="Visualizer Navigation" className="space-y-4 pb-4">
          {filteredSections.length === 0 ? (
            <div className="px-2 py-6 text-center text-xs text-muted-foreground">
              No visualizers match &ldquo;{query}&rdquo;
            </div>
          ) : (
            filteredSections.map((section) => {
              const hasActiveItem = section.items.some((i) => i.href === pathname);
              const isOpen = !!query || hasActiveItem || !collapsedSections[section.id];

              return (
                <Collapsible
                  key={section.id}
                  open={isOpen}
                  onOpenChange={() => toggleSection(section.id)}
                  className="space-y-1"
                >
                  <CollapsibleTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-between px-2 py-1.5 h-auto font-semibold text-left hover:bg-sidebar-accent/70"
                    >
                      <span className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted-foreground">
                        <span className="text-primary/80">{CATEGORY_ICONS[section.id]}</span>
                        {section.heading}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                        <span className="tabular-nums opacity-70">{section.items.length}</span>
                        {isOpen ? (
                          <ChevronDown className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </Button>
                  </CollapsibleTrigger>

                  <CollapsibleContent>
                    <ul className="ml-2.5 pl-2.5 space-y-0.5">
                      {section.items.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                          <li key={item.id}>
                            <Button
                              variant={isActive ? "secondary" : "ghost"}
                              size="sm"
                              asChild
                              className={cn(
                                "w-full justify-between h-8 px-2.5 text-[13px]",
                                isActive
                                  ? "bg-primary/10 text-primary hover:bg-primary/15 font-semibold"
                                  : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-foreground font-medium"
                              )}
                            >
                              <Link href={item.href} onClick={onNavigate}>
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
                            </Button>
                          </li>
                        );
                      })}
                    </ul>
                  </CollapsibleContent>
                </Collapsible>
              );
            })
          )}
        </nav>
      </ScrollArea>

      {/* Sidebar Footer */}
      <div className="px-3 py-2.5 text-[11px] text-muted-foreground flex items-center justify-between shrink-0">
        <span className="flex items-center gap-1.5">
          <FolderTree className="h-3.5 w-3.5 text-primary" />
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
