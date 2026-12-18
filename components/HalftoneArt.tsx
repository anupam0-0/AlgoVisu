"use client";

import React, { useId } from "react";

export type HalftonePalette =
  | "cyber"
  | "violet"
  | "emerald"
  | "amber"
  | "rose"
  | "teal"
  | "indigo"
  | "sky";

const PALETTES: Record<
  HalftonePalette,
  { bg1: string; bg2: string; dot: string; accent: string; highlight: string }
> = {
  cyber: {
    bg1: "#09152b",
    bg2: "#0f2c59",
    dot: "#38bdf8",
    accent: "#26bbff",
    highlight: "#bae6fd",
  },
  violet: {
    bg1: "#160d2e",
    bg2: "#31166b",
    dot: "#a855f7",
    accent: "#c084fc",
    highlight: "#f3e8ff",
  },
  emerald: {
    bg1: "#062118",
    bg2: "#0c4a35",
    dot: "#10b981",
    accent: "#34d399",
    highlight: "#d1fae5",
  },
  amber: {
    bg1: "#241404",
    bg2: "#542a08",
    dot: "#f59e0b",
    accent: "#fbbf24",
    highlight: "#fef3c7",
  },
  rose: {
    bg1: "#290915",
    bg2: "#5c112b",
    dot: "#f43f5e",
    accent: "#fb7185",
    highlight: "#ffe4e6",
  },
  teal: {
    bg1: "#071f24",
    bg2: "#0f4852",
    dot: "#14b8a6",
    accent: "#2dd4bf",
    highlight: "#ccfbf1",
  },
  indigo: {
    bg1: "#0c102b",
    bg2: "#1e2761",
    dot: "#6366f1",
    accent: "#818cf8",
    highlight: "#e0e7ff",
  },
  sky: {
    bg1: "#081c2e",
    bg2: "#0e3b63",
    dot: "#0ea5e9",
    accent: "#38bdf8",
    highlight: "#e0f2fe",
  },
};

export function getPaletteForId(id: string): HalftonePalette {
  const map: Record<string, HalftonePalette> = {
    array: "cyber",
    stack: "indigo",
    queue: "teal",
    "linked-list": "sky",
    "hash-table": "amber",
    tree: "emerald",
    avl: "teal",
    heap: "amber",
    trie: "violet",
    graph: "cyber",
    mst: "emerald",
    sorting: "rose",
    "sorting-race": "amber",
    pathfinding: "sky",
    "n-queens": "violet",
    "lru-cache": "indigo",
    "navigation-system": "cyber",
    sna: "rose",
    "music-playlist": "violet",
    "print-queue": "teal",
    "file-system-explorer": "emerald",
    "ecommerce-ranking": "amber",
    "prefix-search-visualizer": "sky",
    "mst-clustering": "indigo",
    "realtime-leaderboard": "rose",
    "performance-benchmark": "emerald",
  };
  return map[id] ?? "cyber";
}

interface HalftoneArtProps {
  variant?: string;
  palette?: HalftonePalette;
  className?: string;
}

export function HalftoneArt({
  variant = "graph",
  palette,
  className = "",
}: HalftoneArtProps) {
  const uid = useId().replace(/:/g, "");
  const p = PALETTES[palette ?? getPaletteForId(variant)];

  const renderMotif = () => {
    switch (variant) {
      case "sorting":
      case "sorting-race":
      case "ecommerce-ranking":
      case "performance-benchmark":
        return (
          <g>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const heights = [45, 95, 65, 130, 80, 150, 110, 170];
              const h = heights[i];
              const x = 52 + i * 38;
              const y = 195 - h;
              const isAccent = i === 3 || i === 5 || i === 7;
              return (
                <g key={i}>
                  <rect
                    x={x}
                    y={y}
                    width="24"
                    height={h}
                    rx="4"
                    fill={`url(#ht-dense-${uid})`}
                    opacity={isAccent ? 0.95 : 0.65}
                  />
                  <rect
                    x={x}
                    y={y}
                    width="24"
                    height="6"
                    rx="3"
                    fill={isAccent ? p.highlight : p.accent}
                  />
                </g>
              );
            })}
          </g>
        );

      case "tree":
      case "avl":
      case "heap":
      case "trie":
      case "file-system-explorer":
      case "realtime-leaderboard":
        return (
          <g stroke={p.accent} strokeWidth="2.5" strokeOpacity="0.65">
            <line x1="200" y1="52" x2="120" y2="110" />
            <line x1="200" y1="52" x2="280" y2="110" />
            <line x1="120" y1="110" x2="75" y2="170" />
            <line x1="120" y1="110" x2="165" y2="170" />
            <line x1="280" y1="110" x2="235" y2="170" />
            <line x1="280" y1="110" x2="325" y2="170" />
            {[
              [200, 52, 24, true],
              [120, 110, 20, true],
              [280, 110, 20, false],
              [75, 170, 16, false],
              [165, 170, 16, true],
              [235, 170, 16, false],
              [325, 170, 16, false],
            ].map(([cx, cy, r, active], idx) => (
              <g key={idx}>
                <circle
                  cx={cx as number}
                  cy={cy as number}
                  r={r as number}
                  fill={`url(#ht-dense-${uid})`}
                  stroke={active ? p.highlight : p.accent}
                  strokeWidth={active ? 3 : 2}
                />
                {active && (
                  <circle
                    cx={cx as number}
                    cy={cy as number}
                    r={(r as number) * 0.42}
                    fill={p.highlight}
                    stroke="none"
                  />
                )}
              </g>
            ))}
          </g>
        );

      case "pathfinding":
      case "n-queens":
        return (
          <g>
            {Array.from({ length: 6 }).map((_, r) =>
              Array.from({ length: 8 }).map((__, c) => {
                const isPath =
                  (r === 1 && c >= 1 && c <= 3) ||
                  (c === 3 && r >= 1 && r <= 4) ||
                  (r === 4 && c >= 3 && c <= 6);
                const isWall = (r === 2 && c === 2) || (r === 3 && c === 5) || (r === 1 && c === 5);
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={68 + c * 34}
                    y={30 + r * 28}
                    width="28"
                    height="22"
                    rx="4"
                    fill={
                      isPath
                        ? p.accent
                        : isWall
                          ? `url(#ht-dense-${uid})`
                          : p.dot
                    }
                    fillOpacity={isPath ? 0.85 : isWall ? 0.9 : 0.18}
                    stroke={isPath ? p.highlight : p.accent}
                    strokeOpacity={isPath ? 0.9 : 0.25}
                    strokeWidth="1.2"
                  />
                );
              })
            )}
          </g>
        );

      case "array":
      case "stack":
      case "queue":
      case "linked-list":
      case "hash-table":
      case "lru-cache":
      case "print-queue":
      case "music-playlist":
      case "prefix-search-visualizer":
        return (
          <g>
            {[0, 1, 2, 3, 4].map((i) => {
              const x = 44 + i * 66;
              const active = i === 1 || i === 3;
              return (
                <g key={i}>
                  <rect
                    x={x}
                    y="82"
                    width="50"
                    height="56"
                    rx="8"
                    fill={`url(#ht-dense-${uid})`}
                    stroke={active ? p.highlight : p.accent}
                    strokeWidth={active ? 2.5 : 1.5}
                  />
                  <circle
                    cx={x + 25}
                    cy="110"
                    r={active ? 10 : 6}
                    fill={active ? p.highlight : p.accent}
                    fillOpacity={active ? 0.95 : 0.6}
                  />
                  {i < 4 && (
                    <line
                      x1={x + 50}
                      y1="110"
                      x2={x + 66}
                      y2="110"
                      stroke={p.highlight}
                      strokeWidth="2"
                      strokeDasharray="3 3"
                    />
                  )}
                </g>
              );
            })}
          </g>
        );

      case "hero-banner":
      case "discover":
        return (
          <g>
            <circle cx="310" cy="110" r="95" fill={`url(#ht-dense-${uid})`} opacity="0.65" />
            <circle cx="110" cy="150" r="65" fill={`url(#ht-dense-${uid})`} opacity="0.45" />
            <path
              d="M 40 165 Q 140 60, 230 120 T 380 70"
              fill="none"
              stroke={p.highlight}
              strokeWidth="3"
              strokeOpacity="0.7"
            />
            {[
              [80, 130],
              [175, 92],
              [250, 118],
              [335, 82],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r="8"
                fill={p.highlight}
                stroke={p.accent}
                strokeWidth="3"
              />
            ))}
          </g>
        );

      default:
        // Graph / MST / Navigation / SNA / Clustering
        return (
          <g>
            <g stroke={p.accent} strokeWidth="2.2" strokeOpacity="0.6">
              <line x1="85" y1="75" x2="185" y2="55" />
              <line x1="185" y1="55" x2="295" y2="85" />
              <line x1="85" y1="75" x2="140" y2="165" />
              <line x1="185" y1="55" x2="215" y2="145" />
              <line x1="140" y1="165" x2="215" y2="145" />
              <line x1="215" y1="145" x2="315" y2="165" />
              <line x1="295" y1="85" x2="315" y2="165" />
            </g>
            <line
              x1="85"
              y1="75"
              x2="215"
              y2="145"
              stroke={p.highlight}
              strokeWidth="3"
              strokeOpacity="0.9"
            />
            {[
              [85, 75, 18, true],
              [185, 55, 15, false],
              [295, 85, 16, false],
              [140, 165, 15, false],
              [215, 145, 22, true],
              [315, 165, 17, false],
            ].map(([cx, cy, r, active], idx) => (
              <g key={idx}>
                <circle
                  cx={cx as number}
                  cy={cy as number}
                  r={r as number}
                  fill={`url(#ht-dense-${uid})`}
                  stroke={active ? p.highlight : p.accent}
                  strokeWidth={active ? 3 : 2}
                />
                {active && (
                  <circle
                    cx={cx as number}
                    cy={cy as number}
                    r="7"
                    fill={p.highlight}
                  />
                )}
              </g>
            ))}
          </g>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 400 225"
      preserveAspectRatio="xMidYMid slice"
      className={`w-full h-full select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={p.bg1} />
          <stop offset="100%" stopColor={p.bg2} />
        </linearGradient>

        <radialGradient id={`glow-${uid}`} cx="70%" cy="30%" r="65%">
          <stop offset="0%" stopColor={p.accent} stopOpacity="0.38" />
          <stop offset="100%" stopColor={p.bg1} stopOpacity="0" />
        </radialGradient>

        {/* Background staggered halftone dot matrix */}
        <pattern
          id={`ht-bg-${uid}`}
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="3.5" cy="3.5" r="1.4" fill={p.dot} fillOpacity="0.24" />
          <circle cx="10.5" cy="10.5" r="1.4" fill={p.dot} fillOpacity="0.18" />
        </pattern>

        {/* Dense halftone fill for foreground geometric shapes */}
        <pattern
          id={`ht-dense-${uid}`}
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
        >
          <rect width="8" height="8" fill={p.bg2} fillOpacity="0.55" />
          <circle cx="2" cy="2" r="1.5" fill={p.accent} fillOpacity="0.9" />
          <circle cx="6" cy="6" r="1.5" fill={p.dot} fillOpacity="0.75" />
        </pattern>
      </defs>

      <rect width="400" height="225" fill={`url(#bg-${uid})`} />
      <rect width="400" height="225" fill={`url(#ht-bg-${uid})`} />
      <rect width="400" height="225" fill={`url(#glow-${uid})`} />
      {renderMotif()}
    </svg>
  );
}
