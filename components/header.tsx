"use client";

import Link from "next/link";
import React from "react";
import { FaGithub } from "react-icons/fa";
import { CommandMenu } from "@/components/command-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 max-w-screen-2xl items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold tracking-tight text-foreground"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-primary-foreground text-xs font-bold">
              V
            </span>
            <span>VTRACE</span>
          </Link>

          <nav className="hidden md:flex items-center gap-5 text-sm">
            <Link
              href="/visualizers"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Visualizers
            </Link>
            <Link
              href="/visualizers#linear"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Data Structures
            </Link>
            <Link
              href="/visualizers#algorithms"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Algorithms
            </Link>
            <Link
              href="/visualizers#applications"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Applications
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <CommandMenu />
          </div>
          <Button variant="ghost" size="icon" asChild className="h-8 w-8">
            <Link
              href="https://github.com/anupam0-0/Algorithm-Visualiser"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub className="h-4 w-4" />
            </Link>
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
