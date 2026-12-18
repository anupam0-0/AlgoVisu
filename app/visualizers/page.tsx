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
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Footer from "@/components/Footer";
import { NAV_SECTIONS, type CategoryId, type Difficulty } from "@/lib/navigation";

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
  overview: <Layers className="h-5 w-5" />,
  linear: <Layers className="h-5 w-5 text-sky-500" />,
  "non-linear": <GitBranch className="h-5 w-5 text-amber-500" />,
  algorithms: <Workflow className="h-5 w-5 text-violet-500" />,
  applications: <Sparkles className="h-5 w-5 text-emerald-500" />,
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
      return "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300";
    case "Intermediate":
      return "bg-amber-500/10 text-amber-700 dark:text-amber-300";
    case "Advanced":
      return "bg-rose-500/10 text-rose-700 dark:text-rose-300";
    default:
      return "bg-muted text-muted-foreground";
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
      <div className="container mx-auto px-4 lg:px-8 py-8 max-w-[90rem] flex-1">
        {/* Hero Header */}
        <div className="mb-6 pb-2">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary mb-2">
                <Sparkles className="h-3.5 w-3.5" />
                Interactive Learning Workspace
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Choose Your Learning Path
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base mt-2 max-w-2xl">
                Explore interactive data structures, step-by-step algorithms, and real-world
                engineering applications. Use the sidebar or filters below to jump right in.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <Input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search algorithms, topics..."
                aria-label="Search visualizers"
                className="pl-9 pr-8 text-sm"
              />
              {searchQuery && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-0.5 top-1/2 -translate-y-1/2 h-8 w-8 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>

          {/* Filter Bar */}
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <Tabs
              value={selectedCategory}
              onValueChange={(v) => setSelectedCategory(v as "all" | CategoryId)}
            >
              <TabsList className="flex-wrap h-auto bg-muted/60 p-1">
                {CATEGORY_TABS.map((tab) => (
                  <TabsTrigger key={tab.id} value={tab.id} className="text-xs px-3 py-1.5">
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-muted-foreground mr-1">Difficulty:</span>
              {DIFFICULTY_FILTERS.map((diff) => (
                <Button
                  key={diff}
                  type="button"
                  size="sm"
                  variant={selectedDifficulty === diff ? "secondary" : "ghost"}
                  onClick={() => setSelectedDifficulty(diff)}
                  className="h-7 px-2.5 text-xs capitalize"
                >
                  {diff === "all" ? "All" : diff}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Sections */}
        {totalShown === 0 ? (
          <Card className="bg-muted/30">
            <CardContent className="py-16 text-center">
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
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-12">
            {filteredSections.map((section) => (
              <section key={section.id} id={section.id} className="space-y-5">
                <div className="flex items-center justify-between pb-1">
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-md bg-muted/70 flex items-center justify-center">
                      {SECTION_ICONS[section.id]}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold tracking-tight text-foreground">
                        {section.heading}
                      </h2>
                      <p className="text-xs text-muted-foreground">{section.subtitle}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-xs font-medium">
                    {section.items.length} {section.items.length === 1 ? "module" : "modules"}
                  </Badge>
                </div>

                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {section.items.map((item) => (
                    <Card
                      key={item.id}
                      className="group flex flex-col justify-between bg-card/50 hover:bg-card text-card-foreground transition-colors rounded-xl"
                    >
                      <div>
                        <CardHeader className="pb-3">
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <div className="h-8 w-8 rounded-md bg-muted/70 text-foreground flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                {ITEM_ICONS[item.id] ?? <Layers className="h-5 w-5" />}
                              </div>
                              <div className="min-w-0">
                                <CardTitle className="text-base font-semibold text-foreground truncate">
                                  {item.title}
                                </CardTitle>
                                {item.difficulty && (
                                  <Badge
                                    variant="outline"
                                    className={`text-[10px] mt-0.5 font-medium ${getDifficultyBadgeClass(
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

                        <CardContent className="pb-4">
                          <CardDescription className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">
                            {item.description}
                          </CardDescription>
                          {item.topics && item.topics.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {item.topics.map((topic) => (
                                <Badge
                                  key={topic}
                                  variant="secondary"
                                  className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-muted/70 text-muted-foreground"
                                >
                                  {topic}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </CardContent>
                      </div>

                      <CardFooter className="pt-0">
                        <Button asChild className="w-full h-9 rounded-lg">
                          <Link href={item.href}>
                            <Play className="h-3.5 w-3.5 mr-2" />
                            Start Learning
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
