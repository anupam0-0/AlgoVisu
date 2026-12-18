"use client";

import React from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Layers,
  Play,
  Sparkles,
  Terminal,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { HalftoneArt, type HalftonePalette } from "@/components/HalftoneArt";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { NAV_SECTIONS, type NavItem } from "@/lib/navigation";

const ALL_ITEMS: NavItem[] = NAV_SECTIONS.filter((s) => s.id !== "overview").flatMap(
  (s) => s.items
);

const DISCOVER_ITEMS = [
  "array",
  "stack",
  "queue",
  "linked-list",
  "hash-table",
  "lru-cache",
]
  .map((id) => ALL_ITEMS.find((i) => i.id === id))
  .filter((i): i is NavItem => Boolean(i));

const TRENDING_POSTERS = [
  "tree",
  "heap",
  "trie",
  "file-system-explorer",
  "mst-clustering",
]
  .map((id) => ALL_ITEMS.find((i) => i.id === id))
  .filter((i): i is NavItem => Boolean(i));

export default function LandingPage() {
  const linearColumn = ALL_ITEMS.filter((i) => i.category === "linear").slice(0, 5);
  const nonLinearColumn = ALL_ITEMS.filter((i) => i.category === "non-linear").slice(0, 5);
  const algoColumn = ALL_ITEMS.filter((i) => i.category === "algorithms").slice(0, 5);

  return (
    <div className="min-h-screen bg-[#101014] text-[#f5f5f7] selection:bg-[#26bbff]/30 selection:text-white">
      {/* Top Utility Navigation */}
      <header className="sticky top-0 z-50 h-14 bg-[#121216]/90 backdrop-blur-md">
        <div className="max-w-[1360px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-7">
            <Link href="/" className="flex items-center gap-2.5 font-extrabold tracking-tight text-white">
              <span className="text-base tracking-wide">VTRACE</span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              <Button variant="ghost" size="sm" asChild className="text-xs text-white hover:text-[#26bbff] hover:bg-white/[0.06]">
                <Link href="/visualizers">Discover</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild className="text-xs text-[#a1a1aa] hover:text-white hover:bg-white/[0.06]">
                <Link href="/visualizers#linear">Data Structures</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild className="text-xs text-[#a1a1aa] hover:text-white hover:bg-white/[0.06]">
                <Link href="/visualizers#algorithms">Algorithms</Link>
              </Button>
              <Button variant="ghost" size="sm" asChild className="text-xs text-[#a1a1aa] hover:text-white hover:bg-white/[0.06]">
                <Link href="/visualizers#applications">Applications</Link>
              </Button>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <Button
              variant="ghost"
              size="icon"
              asChild
              className="h-8 w-8 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] text-[#d4d4d8] hover:text-white"
            >
              <Link
                href="https://github.com/anupam0-0/Algorithm-Visualiser"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="sm"
              asChild
              className="h-8 px-4 rounded-lg bg-[#26bbff] hover:bg-[#4cc9ff] text-[#09152b] text-xs font-bold"
            >
              <Link href="/visualizers">Launch Lab</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-[1360px] mx-auto px-4 sm:px-6 pb-20 space-y-12">
        {/* Top Promotional Banner */}
        <section className="pt-5">
          <Card className="relative overflow-hidden rounded-2xl bg-transparent min-h-[170px] sm:min-h-[200px] flex items-center justify-center text-center px-6 py-8">
            <div className="absolute inset-0">
              <HalftoneArt variant="hero-banner" palette="violet" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101014]/85 via-[#101014]/45 to-transparent" />
            </div>
            <div className="relative z-10 max-w-2xl space-y-3">
              <Badge className="bg-white/10 hover:bg-white/15 backdrop-blur-sm text-[11px] font-semibold uppercase tracking-widest text-[#e9d5ff] gap-1.5">
                <Sparkles className="h-3 w-3 text-[#c084fc]" />
                25 Interactive DSA Modules
              </Badge>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                Master Algorithms Visually
              </h1>
              <p className="text-xs sm:text-sm text-[#d4d4d8]">
                Step through arrays, trees, graphs, sorting races, and real-world engineering systems in real time.
              </p>
              <div className="pt-1">
                <Button
                  size="sm"
                  asChild
                  className="px-5 py-2 rounded-lg bg-white text-[#101014] hover:bg-[#e4e4e7] text-xs font-bold"
                >
                  <Link href="/visualizers">Explore All Visualizers</Link>
                </Button>
              </div>
            </div>
          </Card>
        </section>

        {/* Split Highlight Section ("Discover Something New") */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
              Core Foundations
              <ChevronRight className="h-4 w-4 text-[#a1a1aa]" />
            </h2>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="h-7 w-7 rounded-full bg-[#1b1b20] text-[#a1a1aa] hover:text-white hover:bg-[#24242b]"
              >
                <Link href="/visualizers#linear" aria-label="Previous">
                  <ChevronLeft className="h-3.5 w-3.5" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                asChild
                className="h-7 w-7 rounded-full bg-[#1b1b20] text-[#a1a1aa] hover:text-white hover:bg-[#24242b]"
              >
                <Link href="/visualizers#linear" aria-label="Next">
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Promo Halftone Card */}
            <Card className="lg:col-span-4 relative rounded-2xl overflow-hidden bg-transparent min-h-[260px] flex flex-col justify-between p-6">
              <div className="absolute inset-0">
                <HalftoneArt variant="discover" palette="cyber" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09152b]/95 via-[#09152b]/35 to-transparent" />
              </div>
              <div className="relative z-10">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#bae6fd]">
                  START HERE
                </span>
                <h3 className="text-3xl font-black text-white mt-2 leading-tight">
                  Discover something new
                </h3>
              </div>
              <div className="relative z-10 pt-6">
                <Button
                  size="sm"
                  asChild
                  className="px-5 py-2 rounded-lg bg-white text-[#101014] hover:bg-[#e4e4e7] text-xs font-bold"
                >
                  <Link href="/visualizers">Browse All</Link>
                </Button>
              </div>
            </Card>

            {/* Right 2-Column Compact Module List */}
            <div className="lg:col-span-8 grid sm:grid-cols-2 gap-3">
              {DISCOVER_ITEMS.map((item) => (
                <Link key={item.id} href={item.href} className="group block">
                  <Card className="h-full bg-[#16161b] hover:bg-[#1f1f26] transition-all rounded-xl">
                    <CardContent className="p-3 flex items-center gap-3.5">
                      <div className="h-16 w-20 rounded-lg overflow-hidden shrink-0">
                        <HalftoneArt variant={item.id} />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0 rounded bg-[#26bbff]/15 text-[#26bbff] hover:bg-[#26bbff]/20">
                            {item.category}
                          </Badge>
                          {item.difficulty && (
                            <span className="text-[10px] text-[#a1a1aa]">{item.difficulty}</span>
                          )}
                        </div>
                        <h4 className="text-sm font-semibold text-white group-hover:text-[#26bbff] transition-colors truncate">
                          {item.title}
                        </h4>
                        <p className="text-xs text-[#a1a1aa] truncate">{item.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 3-Column Categorized Directory Lists */}
        <section className="grid md:grid-cols-3 gap-6">
          {[
            { title: "Linear Structures", href: "/visualizers#linear", items: linearColumn },
            { title: "Non-Linear Structures", href: "/visualizers#non-linear", items: nonLinearColumn },
            { title: "Classic Algorithms", href: "/visualizers#algorithms", items: algoColumn },
          ].map((col) => (
            <div key={col.title} className="space-y-3">
              <Link
                href={col.href}
                className="inline-flex items-center gap-1.5 text-base font-bold text-white hover:text-[#26bbff] transition-colors"
              >
                <span>{col.title}</span>
                <ChevronRight className="h-4 w-4 text-[#a1a1aa]" />
              </Link>

              <div className="space-y-2">
                {col.items.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="group flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#1a1a20] transition-colors"
                  >
                    <div className="h-14 w-12 rounded-lg overflow-hidden shrink-0">
                      <HalftoneArt variant={item.id} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-white group-hover:text-[#26bbff] transition-colors truncate">
                        {item.shortTitle}
                      </div>
                      <div className="text-[11px] text-[#a1a1aa] mt-0.5 truncate">
                        {item.topics?.slice(0, 2).join(" • ")}
                      </div>
                    </div>
                    {item.difficulty && (
                      <Badge className="text-[10px] font-medium px-2 py-0.5 rounded bg-white/[0.06] hover:bg-white/[0.1] text-[#d4d4d8]">
                        {item.difficulty}
                      </Badge>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>



        {/* Bottom 3-Card Category Callouts */}
        <section className="grid md:grid-cols-3 gap-5">
          {[
            {
              title: "Core Data Structures",
              desc: "Build intuition for arrays, stacks, queues, trees, heaps, and hash tables.",
              href: "/visualizers#linear",
              cta: "Browse Structures",
              palette: "cyber" as HalftonePalette,
              variant: "array",
              icon: <Layers className="h-4 w-4" />,
            },
            {
              title: "Algorithmic Challenges",
              desc: "Watch sorting races, A* pathfinding, and N-Queens backtracking unfold step by step.",
              href: "/visualizers#algorithms",
              cta: "Run Algorithms",
              palette: "violet" as HalftonePalette,
              variant: "n-queens",
              icon: <Terminal className="h-4 w-4" />,
            },
            {
              title: "Real-World Systems",
              desc: "See how GPS routing, social graphs, and leaderboards work under the hood.",
              href: "/visualizers#applications",
              cta: "Explore Labs",
              palette: "emerald" as HalftonePalette,
              variant: "mst-clustering",
              icon: <Compass className="h-4 w-4" />,
            },
          ].map((box) => (
            <Card
              key={box.title}
              className="rounded-2xl overflow-hidden bg-[#16161b] flex flex-col justify-between"
            >
              <div className="h-40 relative overflow-hidden">
                <HalftoneArt variant={box.variant} palette={box.palette} />
                <div className="absolute inset-0 bg-gradient-to-t from-[#16161b] via-transparent to-transparent" />
              </div>
              <CardHeader className="p-5 pt-2 pb-2">
                <CardTitle className="flex items-center gap-2 text-white font-bold text-base">
                  <span className="text-[#26bbff]">{box.icon}</span>
                  <span>{box.title}</span>
                </CardTitle>
                <CardDescription className="text-xs text-[#a1a1aa] leading-relaxed">
                  {box.desc}
                </CardDescription>
              </CardHeader>
              <CardFooter className="p-5 pt-2">
                <Button
                  variant="ghost"
                  size="sm"
                  asChild
                  className="px-4 py-1.5 rounded-lg bg-white/[0.08] hover:bg-white/[0.16] text-xs font-semibold text-white"
                >
                  <Link href={box.href}>{box.cta}</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </section>
      </main>
    </div>
  );
}
