"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home, Menu, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { AppSidebar } from "@/components/app-sidebar";
import { CommandMenu } from "@/components/command-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { findNavContext } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { section, item } = findNavContext(pathname);

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      {/* Desktop Sidebar */}
      <div
        className={cn(
          "hidden lg:block shrink-0 transition-all duration-200 ease-in-out",
          sidebarOpen ? "w-60" : "w-0 overflow-hidden"
        )}
      >
        <div className="sticky top-0 h-screen w-60">
          <AppSidebar />
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            <AppSidebar onNavigate={() => setMobileOpen(false)} />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(false)}
              aria-label="Close sidebar"
              className="absolute top-2.5 right-2.5 h-8 w-8 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Unified Sticky Top Bar */}
        <header className="sticky top-0 z-30 h-14 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="h-full px-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 min-w-0">
              {/* Mobile Sidebar Trigger */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden h-9 w-9 text-foreground"
              >
                <Menu className="h-5 w-5" />
              </Button>

              {/* Desktop Sidebar Collapse Toggle */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen((prev) => !prev)}
                aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
                title={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
                className="hidden lg:inline-flex h-9 w-9 text-muted-foreground hover:text-foreground"
              >
                {sidebarOpen ? (
                  <PanelLeftClose className="h-4 w-4" />
                ) : (
                  <PanelLeftOpen className="h-4 w-4" />
                )}
              </Button>

              {/* Hierarchy Breadcrumb */}
              <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm min-w-0">
                <Link
                  href="/"
                  className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
                  title="Landing Page"
                >
                  <Home className="h-4 w-4" />
                </Link>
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
              <div className="hidden sm:block">
                <CommandMenu />
              </div>
              <ThemeToggle />
              <Button variant="ghost" size="icon" asChild className="h-8 w-8">
                <Link
                  href="https://github.com/darknight08zz/AlgoVisu"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
