import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary">
              <span className="text-lg font-bold text-primary-foreground">
                N
              </span>
            </div>
            <span className="text-lg font-semibold">Next.js 16</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/home"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Home
            </Link>
            <Link
              href="/static"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Static
            </Link>
            <Link
              href="/mixed"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Mixed
            </Link>
          </nav>
        </div>
        <Button asChild size="sm">
          <Link href="https://nextjs.org/docs" target="_blank">
            Documentation
          </Link>
        </Button>
      </div>
    </header>
  );
}
