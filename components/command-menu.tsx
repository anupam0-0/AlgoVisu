"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { FileCode2, Moon, Search, Sun } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { NAV_SECTIONS } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function CommandMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { setTheme } = useTheme();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || e.key === "/") {
        if (
          (e.target instanceof HTMLElement && e.target.isContentEditable) ||
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement ||
          e.target instanceof HTMLSelectElement
        ) {
          return;
        }
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    command();
  };

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className={cn(
          "relative h-8 w-full justify-start rounded-md bg-muted/50 text-xs font-normal text-muted-foreground shadow-none sm:pr-12 md:w-48 lg:w-56",
          className
        )}
      >
        <Search className="mr-2 h-3.5 w-3.5 shrink-0" />
        <span className="truncate">Search visualizers...</span>
        <kbd className="pointer-events-none absolute right-1.5 top-1.5 hidden h-5 select-none items-center gap-1 rounded border border-border bg-background px-1.5 font-mono text-[10px] font-medium text-muted-foreground sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="overflow-hidden p-0 shadow-lg max-w-lg [&>button]:hidden">
          <DialogTitle className="sr-only">Command Menu</DialogTitle>
          <Command className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground">
            <div className="flex items-center border-b border-border px-3">
              <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
              <Command.Input
                placeholder="Type a visualizer, algorithm, or command..."
                className="flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
            <Command.List className="max-h-[320px] overflow-y-auto overflow-x-hidden p-1.5">
              <Command.Empty className="py-6 text-center text-sm text-muted-foreground">
                No results found.
              </Command.Empty>
              {NAV_SECTIONS.map((section) => (
                <Command.Group key={section.id} heading={section.heading}>
                  {section.items.map((item) => (
                    <Command.Item
                      key={item.id}
                      value={`${item.title} ${item.shortTitle} ${item.topics?.join(" ") ?? ""}`}
                      onSelect={() => runCommand(() => router.push(item.href))}
                      className="relative flex cursor-pointer select-none items-center justify-between rounded-sm px-2 py-1.5 text-sm outline-none data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground"
                    >
                      <span className="flex items-center gap-2 truncate">
                        <FileCode2 className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                        <span className="truncate">{item.title}</span>
                      </span>
                      {item.difficulty && (
                        <span className="ml-2 text-[11px] text-muted-foreground shrink-0">
                          {item.difficulty}
                        </span>
                      )}
                    </Command.Item>
                  ))}
                </Command.Group>
              ))}
              <Command.Separator className="my-1 h-px bg-border" />
              <Command.Group heading="Theme">
                <Command.Item
                  value="Light theme mode"
                  onSelect={() => runCommand(() => setTheme("light"))}
                  className="relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground"
                >
                  <Sun className="h-3.5 w-3.5 text-muted-foreground" />
                  <span>Light</span>
                </Command.Item>
                <Command.Item
                  value="Dark theme mode"
                  onSelect={() => runCommand(() => setTheme("dark"))}
                  className="relative flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground"
                >
                  <Moon className="h-3.5 w-3.5 text-muted-foreground" />
                  <span>Dark</span>
                </Command.Item>
              </Command.Group>
            </Command.List>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
