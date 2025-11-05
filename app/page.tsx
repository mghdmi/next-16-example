import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRight, Zap, Layers, RefreshCw } from "lucide-react";

export default async function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-block rounded-full bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
            Next.js 16 Feature
          </div>
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-balance md:text-6xl lg:text-7xl">
            Cache Components for the Modern Web
          </h1>
          <p className="mb-10 text-xl text-muted-foreground text-pretty leading-relaxed">
            Explore Next.js 16's Cache Components, enabling partial prerendering
            and caching for enhanced web app performance. Build faster, smarter
            applications with explicit caching control.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/static">
                Get Started <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight md:text-4xl">
            What's in Next.js 16?
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-border bg-card">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <Zap className="h-6 w-6" />
                </div>
                <CardTitle>Explicit Caching</CardTitle>
                <CardDescription>
                  Use the "use cache" directive to explicitly cache pages,
                  components, and functions with compiler-generated cache keys.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <Layers className="h-6 w-6" />
                </div>
                <CardTitle>Partial Prerendering</CardTitle>
                <CardDescription>
                  Mix static and dynamic content within a single page for
                  optimal user experience and performance.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                  <RefreshCw className="h-6 w-6" />
                </div>
                <CardTitle>Flexible Revalidation</CardTitle>
                <CardDescription>
                  Control cache behavior with revalidateTag(), updateTag(), and
                  refresh() APIs for precise cache management.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
