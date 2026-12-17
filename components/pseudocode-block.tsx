"use client";

import React, { useState } from "react";
import { Highlight, themes } from "prism-react-renderer";
import { Check, Code2, Copy } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

interface PseudocodeBlockProps {
  title?: string;
  lines: string[];
  activeLine?: number;
  language?: string;
  className?: string;
}

export function PseudocodeBlock({
  title = "Pseudocode",
  lines,
  activeLine = -1,
  language = "python",
  className,
}: PseudocodeBlockProps) {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);

  const code = lines.join("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore clipboard errors
    }
  };

  return (
    <Card className={cn("border border-border shadow-none rounded-lg overflow-hidden bg-card", className)}>
      <CardHeader className="px-4 py-2.5 border-b border-border bg-muted/30 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-semibold flex items-center gap-2 text-foreground">
          <Code2 className="h-4 w-4 text-muted-foreground" />
          {title}
        </CardTitle>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="h-7 px-2 text-xs text-muted-foreground hover:text-foreground"
          aria-label="Copy pseudocode"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 mr-1" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 mr-1" />
              Copy
            </>
          )}
        </Button>
      </CardHeader>

      <div className="max-h-80 overflow-y-auto bg-card">
        <Highlight
          theme={theme === "dark" ? themes.vsDark : themes.github}
          code={code}
          language={language}
        >
          {({ tokens, getLineProps, getTokenProps }) => (
            <pre className="p-3 text-xs sm:text-[13px] font-mono leading-relaxed overflow-x-auto m-0 bg-transparent">
              {tokens.map((line, i) => {
                const lineNumber = i + 1;
                const isActive = activeLine === lineNumber;
                const lineProps = getLineProps({ line });

                return (
                  <div
                    key={i}
                    {...lineProps}
                    className={cn(
                      "flex items-start px-2.5 py-1 rounded-sm transition-colors border-l-2",
                      isActive
                        ? "bg-accent border-foreground font-medium"
                        : "border-transparent hover:bg-muted/50"
                    )}
                  >
                    <span className="w-7 shrink-0 select-none text-[11px] tabular-nums text-muted-foreground/70">
                      {lineNumber}
                    </span>
                    <span className="flex-1 whitespace-pre">
                      {line.length === 1 && line[0].empty ? "\u00A0" : (
                        line.map((token, key) => (
                          <span key={key} {...getTokenProps({ token })} />
                        ))
                      )}
                    </span>
                  </div>
                );
              })}
            </pre>
          )}
        </Highlight>
      </div>
    </Card>
  );
}
