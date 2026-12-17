"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Play, Sliders, Terminal } from "lucide-react";
import Header from "@/components/header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NAV_SECTIONS, type CategoryId } from "@/lib/navigation";

const SHOWCASE_TABS: Array<{ id: CategoryId; label: string }> = [
  { id: "linear", label: "Linear" },
  { id: "non-linear", label: "Non-Linear" },
  { id: "algorithms", label: "Algorithms" },
  { id: "applications", label: "Applications" },
];

export default function HomePage() {
  const totalModules = NAV_SECTIONS.filter((s) => s.id !== "overview").reduce(
    (sum, s) => sum + s.items.length,
    0
  );

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="container mx-auto max-w-screen-2xl px-4 md:px-6 pt-10 pb-8 md:pt-14 md:pb-10">
          <div className="flex flex-col items-start gap-3 max-w-3xl">
            <Link
              href="/visualizers"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-foreground transition-colors hover:bg-muted"
            >
              <span>{totalModules} Interactive Modules</span>
              <span className="h-3 w-px bg-border" />
              <span className="text-muted-foreground inline-flex items-center gap-1">
                Explore Hub <ArrowRight className="h-3 w-3" />
              </span>
            </Link>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-foreground">
              Interactive Data Structures &amp; Algorithms Visualizer.
            </h1>

            <p className="text-base text-muted-foreground sm:text-lg max-w-2xl leading-relaxed">
              Step through execution in real time, inspect state transitions, and compare
              time and space complexity across {totalModules} interactive visualizers.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <Button asChild size="sm" className="h-9 px-4">
                <Link href="/visualizers">
                  Start Visualizing
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm" className="h-9 px-4">
                <Link href="/visualizers/sorting">
                  Try Sorting
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Interactive Module Explorer (shadcn-style bordered showcase) */}
        <section className="container mx-auto max-w-screen-2xl px-4 md:px-6 pb-10">
          <Tabs defaultValue="algorithms" className="w-full">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3">
              <TabsList className="h-9 w-fit">
                {SHOWCASE_TABS.map((tab) => (
                  <TabsTrigger key={tab.id} value={tab.id} className="text-xs px-3">
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              <Link
                href="/visualizers"
                className="text-xs text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
              >
                View all {totalModules} visualizers
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            {SHOWCASE_TABS.map((tab) => {
              const section = NAV_SECTIONS.find((s) => s.id === tab.id);
              if (!section) return null;

              return (
                <TabsContent key={tab.id} value={tab.id} className="mt-0">
                  <div className="rounded-lg border border-border bg-card">
                    <div className="flex items-center justify-between border-b border-border px-4 py-2.5 bg-muted/30">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-foreground">
                          {section.heading}
                        </span>
                        <span className="text-xs text-muted-foreground hidden sm:inline">
                          — {section.subtitle}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono text-muted-foreground">
                        {section.items.length} modules
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:gap-px bg-border">
                      {section.items.map((item) => (
                        <Link
                          key={item.id}
                          href={item.href}
                          className="group flex flex-col justify-between bg-card p-4 transition-colors hover:bg-muted/40"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-medium text-foreground group-hover:underline underline-offset-4">
                                {item.title}
                              </span>
                              {item.difficulty && (
                                <Badge
                                  variant="secondary"
                                  className="text-[10px] font-normal px-1.5 py-0 h-5 shrink-0"
                                >
                                  {item.difficulty}
                                </Badge>
                              )}
                            </div>
                            <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                              {item.description}
                            </p>
                          </div>

                          {item.topics && item.topics.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1">
                              {item.topics.slice(0, 3).map((topic) => (
                                <span
                                  key={topic}
                                  className="rounded border border-border bg-muted/50 px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
                                >
                                  {topic}
                                </span>
                              ))}
                            </div>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              );
            })}
          </Tabs>
        </section>

        {/* Compact Capabilities Strip */}
        <section className="container mx-auto max-w-screen-2xl px-4 md:px-6 pb-10">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Play className="h-4 w-4 text-muted-foreground" />
                Step-by-Step Execution
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                Inspect every comparison, swap, pointer update, and recursion frame at your own pace.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Sliders className="h-4 w-4 text-muted-foreground" />
                Real-Time Controls
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                Play, pause, step forward or backward, adjust playback speed, and test custom inputs.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                <Terminal className="h-4 w-4 text-muted-foreground" />
                Complexity &amp; Concepts
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                Side-by-side time/space complexity analysis, conceptual notes, and real-world use cases.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
