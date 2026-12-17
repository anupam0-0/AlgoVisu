"use client";

import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Separator } from "../components/ui/separator";
import Link from "next/link";
import {
  ArrowLeft,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Clock,
  Zap,
  Sparkles,
  ListOrdered,
} from "lucide-react";
import type { ReactNode } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

interface VisualizerLayoutProps {
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  children: ReactNode;
  isPlaying?: boolean;
  onPlay?: () => void;
  onPause?: () => void;
  onStepBack?: () => void;
  onStepForward?: () => void;
  onReset?: () => void;
  currentStep?: number;
  totalSteps?: number;
  complexity?: {
    time: string;
    space: string;
  };
  applications?: Array<{
    title: string;
    description: string;
    examples: string[];
  }>;
  concepts?: ReactNode;
  defaultTab?: "visualize" | "concepts";
}

export function VisualizerLayout({
  title,
  description,
  difficulty,
  children,
  isPlaying = false,
  onPlay,
  onPause,
  onStepBack,
  onStepForward,
  onReset,
  currentStep = 0,
  totalSteps = 0,
  complexity,
  applications = [],
  concepts,
  defaultTab = "visualize",
}: VisualizerLayoutProps) {
  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "Beginner":
        return "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30";
      case "Intermediate":
        return "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30";
      case "Advanced":
        return "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const hasAlgorithmControls = !!(
    onPlay &&
    onPause &&
    onStepBack &&
    onStepForward &&
    onReset
  );
  const progressPercentage =
    totalSteps > 0 ? (currentStep / totalSteps) * 100 : 0;

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-background text-foreground">
      <div className="container mx-auto px-4 lg:px-6 py-4 max-w-[90rem] pb-8">
        {/* Page Header */}
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-border">
          <div className="flex items-start gap-3">
            <Button
              variant="outline"
              size="icon"
              asChild
              className="h-8 w-8 shrink-0 rounded-md border-border bg-background hover:bg-accent"
              title="Back to All Visualizers"
            >
              <Link href="/visualizers">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                  {title}
                </h1>
                <Badge
                  variant="outline"
                  className={`text-xs font-medium border ${getDifficultyColor(
                    difficulty
                  )}`}
                >
                  {difficulty}
                </Badge>
              </div>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 max-w-3xl">
                {description}
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-4 items-start">
          {/* Main Visualization Area */}
          <div className="lg:col-span-3 min-w-0">
            <Tabs defaultValue={defaultTab} className="w-full">
              {concepts && (
                <TabsList className="grid w-full grid-cols-2 max-w-[320px] mb-4 bg-muted p-1 rounded-md">
                  <TabsTrigger value="visualize" className="text-xs font-medium rounded-sm">
                    Visualization
                  </TabsTrigger>
                  <TabsTrigger value="concepts" className="text-xs font-medium rounded-sm">
                    Learn Concepts
                  </TabsTrigger>
                </TabsList>
              )}

              <TabsContent value="visualize" className="mt-0 space-y-4">
                {/* Visualization Canvas Card */}
                <Card className="shadow-none bg-card text-card-foreground border border-border rounded-lg overflow-hidden">
                  <CardContent className="p-0">
                    {hasAlgorithmControls && totalSteps > 0 && (
                      <div className="px-4 pt-3.5 pb-2.5 border-b border-border bg-muted/30">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                            Progress
                          </span>
                          <span className="text-xs font-mono text-foreground">
                            {currentStep} / {totalSteps}
                          </span>
                        </div>
                        <Progress value={progressPercentage} className="h-1.5" />
                      </div>
                    )}

                    <div className="p-4 min-h-[340px] flex items-center justify-center">
                      {children}
                    </div>
                  </CardContent>
                </Card>

                {/* Algorithm Controls */}
                {hasAlgorithmControls && (
                  <Card className="shadow-sm bg-card text-card-foreground border border-border rounded-xl">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base font-semibold flex items-center gap-2">
                        <Play className="h-4 w-4 text-primary" />
                        Algorithm Controls
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={onStepBack}
                          disabled={currentStep === 0}
                          className="h-9 px-3 border-border"
                        >
                          <SkipBack className="h-4 w-4" />
                        </Button>
                        {isPlaying ? (
                          <Button
                            onClick={onPause}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 h-9 shadow-sm"
                          >
                            <Pause className="h-4 w-4 mr-2" />
                            Pause
                          </Button>
                        ) : (
                          <Button
                            onClick={onPlay}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 h-9 shadow-sm"
                          >
                            <Play className="h-4 w-4 mr-2" />
                            Play
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={onStepForward}
                          disabled={currentStep >= totalSteps}
                          className="h-9 px-3 border-border"
                        >
                          <SkipForward className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={onReset}
                          className="h-9 px-3 border-border hover:bg-destructive/10 hover:text-destructive hover:border-destructive/40"
                        >
                          <RotateCcw className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="text-center">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-xs font-medium text-muted-foreground border border-border">
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isPlaying
                                ? "bg-emerald-500 animate-pulse"
                                : "bg-muted-foreground/50"
                            }`}
                          />
                          {isPlaying ? "Running" : "Paused"}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {concepts && (
                <TabsContent value="concepts" className="mt-0">
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                    {concepts}
                  </div>
                </TabsContent>
              )}
            </Tabs>
          </div>

          {/* Right Inspector Panel */}
          <div className="space-y-5 lg:sticky lg:top-20">
            {/* Complexity Analysis */}
            {complexity && (
              <Card className="shadow-sm bg-card text-card-foreground border border-border rounded-xl">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-semibold flex items-center gap-2">
                    <Zap className="h-4 w-4 text-amber-500" />
                    Complexity Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 bg-muted/50 rounded-lg border border-border">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Clock className="h-3.5 w-3.5 text-primary" />
                      <span className="text-xs font-medium text-muted-foreground">
                        Time Complexity
                      </span>
                    </div>
                    <Badge
                      variant="outline"
                      className="font-mono text-xs text-primary bg-primary/10 border-primary/25"
                    >
                      {complexity.time}
                    </Badge>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg border border-border">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Zap className="h-3.5 w-3.5 text-emerald-500" />
                      <span className="text-xs font-medium text-muted-foreground">
                        Space Complexity
                      </span>
                    </div>
                    <Badge
                      variant="outline"
                      className="font-mono text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/25"
                    >
                      {complexity.space}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Algorithm Steps */}
            {hasAlgorithmControls && (
              <Card className="shadow-sm bg-card text-card-foreground border border-border rounded-xl">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-semibold flex items-center gap-2">
                    <ListOrdered className="h-4 w-4 text-primary" />
                    Algorithm Steps
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-xs text-muted-foreground p-3 bg-muted/50 rounded-lg border border-border leading-relaxed">
                    Step-by-step explanation will appear here as you progress
                    through the algorithm.
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Real-world Applications */}
            {applications.length > 0 && (
              <Card className="shadow-sm bg-card text-card-foreground border border-border rounded-xl">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-semibold flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary" />
                    Real-world Applications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {applications.map((app, index) => (
                    <div key={index}>
                      <div className="p-3.5 bg-muted/40 rounded-lg border border-border">
                        <h4 className="font-semibold text-sm mb-1.5 text-foreground">
                          {app.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mb-2.5 leading-relaxed">
                          {app.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {app.examples.map((example, exIndex) => (
                            <span
                              key={exIndex}
                              className="text-[11px] bg-background rounded-md px-2.5 py-1 border border-border text-foreground/85"
                            >
                              {example}
                            </span>
                          ))}
                        </div>
                      </div>
                      {index < applications.length - 1 && (
                        <Separator className="mt-3" />
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
