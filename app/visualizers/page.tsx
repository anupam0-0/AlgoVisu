"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  ChartBar,
  Crown,
  FolderTree,
  GitBranch,
  Layers,
  Music,
  Network,
  Play,
  Printer,
  Search,
  Shuffle,
  Sigma,
  Sparkles,
  TrendingUp,
  Trophy,
  Workflow,
  Zap,
  X,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import { NAV_SECTIONS, type CategoryId, type Difficulty } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const ITEM_ICONS: Record<string, React.ReactNode> = {
  array: <BarChart3 className="h-5 w-5" />,
  stack: <Layers className="h-5 w-5" />,
  queue: <Layers className="h-5 w-5" />,
  "linked-list": <Network className="h-5 w-5" />,
  "hash-table": <Sigma className="h-5 w-5" />,
  tree: <GitBranch className="h-5 w-5" />,
  avl: <GitBranch className="h-5 w-5" />,
  heap: <BarChart3 className="h-5 w-5" />,
  trie: <Search className="h-5 w-5" />,
  graph: <Network className="h-5 w-5" />,
  mst: <GitBranch className="h-5 w-5" />,
  sorting: <Shuffle className="h-5 w-5" />,
  "sorting-race": <Zap className="h-5 w-5" />,
  pathfinding: <Network className="h-5 w-5" />,
  "n-queens": <Crown className="h-5 w-5" />,
  "lru-cache": <Zap className="h-5 w-5" />,
  "navigation-system": <Network className="h-5 w-5" />,
  sna: <Network className="h-5 w-5" />,
  "music-playlist": <Music className="h-5 w-5" />,
  "print-queue": <Printer className="h-5 w-5" />,
  "file-system-explorer": <FolderTree className="h-5 w-5" />,
  "ecommerce-ranking": <TrendingUp className="h-5 w-5" />,
  "prefix-search-visualizer": <Search className="h-5 w-5" />,
  "mst-clustering": <GitBranch className="h-5 w-5" />,
  "realtime-leaderboard": <Trophy className="h-5 w-5" />,
  "performance-benchmark": <ChartBar className="h-5 w-5" />,
};

const SECTION_ICONS: Record<CategoryId, React.ReactNode> = {
  overview: <Layers className="h-4 w-4 text-muted-foreground" />,
  linear: <Layers className="h-4 w-4 text-muted-foreground" />,
  "non-linear": <GitBranch className="h-4 w-4 text-muted-foreground" />,
  algorithms: <Workflow className="h-4 w-4 text-muted-foreground" />,
  applications: <Sparkles className="h-4 w-4 text-muted-foreground" />,
};

const CATEGORY_TABS: Array<{ id: "all" | CategoryId; label: string }> = [
  { id: "all", label: "All Categories" },
  { id: "linear", label: "Linear" },
  { id: "non-linear", label: "Non-Linear" },
  { id: "algorithms", label: "Algorithms" },
  { id: "applications", label: "Applications" },
];

const DIFFICULTY_FILTERS: Array<"all" | Difficulty> = [
  "all",
  "Beginner",
  "Intermediate",
  "Advanced",
];

function getDifficultyBadgeClass(difficulty?: Difficulty) {
  switch (difficulty) {
    case "Beginner":
      return "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30";
    case "Intermediate":
      return "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30";
    case "Advanced":
      return "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
}

export default function VisualizersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | CategoryId>("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<"all" | Difficulty>("all");

  const contentSections = useMemo(
    () => NAV_SECTIONS.filter((s) => s.id !== "overview"),
    []
  );

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return contentSections
      .filter((section) => selectedCategory === "all" || section.id === selectedCategory)
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => {
          const matchesDiff =
            selectedDifficulty === "all" || item.difficulty === selectedDifficulty;
          const matchesQuery =
            !q ||
            item.title.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            item.topics?.some((t) => t.toLowerCase().includes(q));
          return matchesDiff && matchesQuery;
        }),
      }))
      .filter((section) => section.items.length > 0);
  }, [contentSections, searchQuery, selectedCategory, selectedDifficulty]);

  const totalShown = filteredSections.reduce((acc, s) => acc + s.items.length, 0);

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex flex-col bg-background text-foreground">
      <div className="container mx-auto px-4 lg:px-6 py-5 max-w-[90rem] flex-1">
        {/* Header */}
        <div className="mb-5 pb-4 border-b border-border">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Visualizers
              </h1>
              <p className="text-muted-foreground text-sm mt-1 max-w-2xl">
                Interactive data structures, step-by-step algorithms, and real-world applications.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search algorithms, topics..."
                aria-label="Search visualizers"
                className="w-full h-9 pl-8 pr-8 text-sm rounded-md bg-background border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Filter Bar */}
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {CATEGORY_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={cn(
                    "px-2.5 py-1 rounded-md text-xs font-medium transition-colors border",
                    selectedCategory === tab.id
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-muted-foreground border-border hover:text-foreground hover:bg-accent"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-muted-foreground mr-1">Difficulty:</span>
              {DIFFICULTY_FILTERS.map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setSelectedDifficulty(diff)}
                  className={cn(
                    "px-2.5 py-1 rounded-md text-xs font-medium transition-all border capitalize",
                    selectedDifficulty === diff
                      ? "bg-secondary text-secondary-foreground border-primary/40 font-semibold"
                      : "bg-transparent text-muted-foreground border-border hover:text-foreground hover:bg-muted/60"
                  )}
                >
                  {diff === "all" ? "All" : diff}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sections */}
        {totalShown === 0 ? (
          <div className="py-16 text-center rounded-xl border border-dashed border-border bg-card/50">
            <p className="text-base font-medium text-foreground">
              No visualizers match your current filters.
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Try clearing your search or switching category/difficulty filters.
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
                setSelectedDifficulty("all");
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredSections.map((section) => (
              <section key={section.id} id={section.id} className="space-y-3.5">
                <div className="flex items-center justify-between border-b border-border pb-2.5">
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-md bg-muted flex items-center justify-center border border-border">
                      {SECTION_ICONS[section.id]}
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold tracking-tight text-foreground">
                        {section.heading}
                      </h2>
                      <p className="text-xs text-muted-foreground">{section.subtitle}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs font-normal">
                    {section.items.length} {section.items.length === 1 ? "module" : "modules"}
                  </Badge>
                </div>

                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
                  {section.items.map((item) => (
                    <Card
                      key={item.id}
                      className="group flex flex-col justify-between bg-card text-card-foreground border border-border hover:border-foreground/25 shadow-none transition-colors rounded-lg"
                    >
                      <div>
                        <CardHeader className="p-4 pb-2">
                          <div className="flex items-start justify-between gap-2.5">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="h-8 w-8 rounded-md bg-muted text-foreground flex items-center justify-center shrink-0 border border-border">
                                {ITEM_ICONS[item.id] ?? <Layers className="h-4 w-4" />}
                              </div>
                              <div className="min-w-0">
                                <CardTitle className="text-sm font-semibold text-foreground truncate">
                                  {item.title}
                                </CardTitle>
                                {item.difficulty && (
                                  <Badge
                                    variant="outline"
                                    className={`text-[10px] mt-0.5 font-medium border ${getDifficultyBadgeClass(
                                      item.difficulty
                                    )}`}
                                  >
                                    {item.difficulty}
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                        </CardHeader>

                        <CardContent className="px-4 pb-3">
                          <CardDescription className="text-xs text-muted-foreground leading-relaxed mb-2.5 line-clamp-2">
                            {item.description}
                          </CardDescription>
                          {item.topics && item.topics.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {item.topics.map((topic) => (
                                <span
                                  key={topic}
                                  className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted text-muted-foreground border border-border"
                                >
                                  {topic}
                                </span>
                              ))}
                            </div>
                          )}
                        </CardContent>
                      </div>

                      <CardFooter className="px-4 pb-4 pt-0">
                        <Button asChild size="sm" className="w-full h-8 rounded-md text-xs">
                          <Link href={item.href}>
                            <Play className="h-3 w-3 mr-1.5" />
                            Open Visualizer
                          </Link>
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
