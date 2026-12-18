import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-background py-6 text-xs text-muted-foreground">
      <div className="container mx-auto max-w-screen-2xl px-4 md:px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>
          VTRACE &mdash; Open-source interactive DSA visualizer.
        </p>
        <Link
          href="https://github.com/anupam0-0/Algorithm-Visualiser"
          target="_blank"
          rel="noreferrer"
          className="hover:text-foreground underline-offset-4 hover:underline transition-colors"
        >
          GitHub
        </Link>
      </div>
    </footer>
  );
}
