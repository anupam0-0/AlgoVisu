"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home, Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { findNavContext } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { section, item } = findNavContext(pathname);

  return (
    <TooltipProvider>
      <div className="min-h-screen flex bg-background text-foreground">
        {/* Desktop Sidebar */}
        <div
          className={cn(
            "hidden lg:block shrink-0 transition-all duration-200 ease-in-out",
            sidebarOpen ? "w-64" : "w-0 overflow-hidden"
          )}
        >
          <div className="sticky top-0 h-screen w-64">
            <AppSidebar />
          </div>
        </div>

        {/* Main Column */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Unified Sticky Top Bar */}
          <header className="sticky top-0 z-30 h-14 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
            <div className="h-full px-4 lg:px-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 min-w-0">
                {/* Mobile Sidebar Sheet */}
                <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                  <SheetTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label="Open navigation menu"
                      className="lg:hidden h-9 w-9 text-foreground"
                    >
                      <Menu className="h-5 w-5" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-72 p-0 bg-sidebar">
                    <SheetHeader className="sr-only">
                      <SheetTitle>Visualizer Navigation</SheetTitle>
                    </SheetHeader>
                    <AppSidebar onNavigate={() => setMobileOpen(false)} />
                  </SheetContent>
                </Sheet>

                {/* Desktop Sidebar Collapse Toggle */}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setSidebarOpen((prev) => !prev)}
                      aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
                      className="hidden lg:inline-flex h-9 w-9 text-muted-foreground hover:text-foreground"
                    >
                      {sidebarOpen ? (
                        <PanelLeftClose className="h-4 w-4" />
                      ) : (
                        <PanelLeftOpen className="h-4 w-4" />
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    {sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
                  </TooltipContent>
                </Tooltip>

                {/* Hierarchy Breadcrumb */}
                <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm min-w-0">
                  <Button variant="ghost" size="icon" asChild className="h-7 w-7 shrink-0">
                    <Link href="/" title="Landing Page">
                      <Home className="h-4 w-4 text-muted-foreground" />
                    </Link>
                  </Button>
                  <ChevronRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  <Link
                    href="/visualizers"
                    className={cn(
                      "transition-colors truncate",
                      pathname === "/visualizers"
                        ? "font-semibold text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    Visualizers
                  </Link>
                  {section && section.id !== "overview" && (
                    <>
                      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground shrink-0 hidden sm:block" />
                      <span className="text-muted-foreground truncate hidden sm:inline">
                        {section.heading}
                      </span>
                    </>
                  )}
                  {item && item.href !== "/visualizers" && (
                    <>
                      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                      <span className="font-semibold text-foreground truncate">
                        {item.shortTitle}
                      </span>
                    </>
                  )}
                </nav>
              </div>

              {/* Right Actions */}
              <div className="flex items-center gap-2 shrink-0">
                <ThemeToggle />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon" asChild className="h-8 w-8">
                      <Link
                        href="https://github.com/anupam0-0/Algorithm-Visualiser"
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub Repository"
                      >
                        <FaGithub className="h-4 w-4" />
                      </Link>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>View on GitHub</TooltipContent>
                </Tooltip>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </div>
    </TooltipProvider>
  );
}
