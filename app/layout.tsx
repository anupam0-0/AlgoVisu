import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { ThemeProvider } from "@/components/theme-provider"
import { AgentationDev } from "@/components/agentation-dev"
import "./globals.css"

export const metadata: Metadata = {
  title: "VTRACE - Interactive DSA Visualizer",
  description: "Learn Data Structures and Algorithms through interactive visualizations",
  generator: "v0.app",
}

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem("vtrace-theme");
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (stored === "dark" || (!stored && prefersDark)) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  } catch (e) {}
})();
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <ThemeProvider>
          <Suspense fallback={null}>{children}</Suspense>
          <AgentationDev />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
