import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { CachedContent } from "@/components/cached-content";
import { DynamicContent } from "@/components/dynamic-content";

export default function MixedPage() {
  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <Badge className="mb-4 bg-accent text-accent-foreground">
            Partial Prerendering
          </Badge>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
            Mixed Content with Suspense
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            This page demonstrates the power of combining static and dynamic
            content. Static parts are cached and served instantly, while dynamic
            parts load with Suspense boundaries.
          </p>
        </div>

        <div className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">Static Content (Cached)</h2>
          <CachedContent />
        </div>

        <div className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">
            Dynamic Content (Real-time)
          </h2>
          <Suspense fallback={<DynamicContentSkeleton />}>
            <DynamicContent />
          </Suspense>
        </div>

        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>How Mixed Content Works</CardTitle>
            <CardDescription>
              Combining cached and dynamic content for optimal performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="rounded-lg bg-muted p-4">
                <pre className="text-sm font-mono overflow-x-auto">
                  <code>{`// Parent page (not cached)
export default function MixedPage() {
  return (
    <>
      <CachedContent />
      <Suspense fallback={<Loading />}>
        <DynamicContent />
      </Suspense>
    </>
  )
}`}</code>
                </pre>
              </div>
              <div className="rounded-lg bg-muted p-4">
                <pre className="text-sm font-mono overflow-x-auto">
                  <code>{`// Cached component
'use cache'
export async function CachedContent() {
  const data = await getStaticData()
  return <div>{data}</div>
}`}</code>
                </pre>
              </div>
              <div className="rounded-lg bg-muted p-4">
                <pre className="text-sm font-mono overflow-x-auto">
                  <code>{`// Dynamic component (no cache)
export async function DynamicContent() {
  const data = await getUserData()
  return <div>{data}</div>
}`}</code>
                </pre>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Benefits */}
        <div className="mt-12">
          <h2 className="mb-6 text-2xl font-bold">Best of Both Worlds</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg">Performance Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-accent">✓</span>
                    <span>Static content loads instantly from cache</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">✓</span>
                    <span>Dynamic content streams in progressively</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">✓</span>
                    <span>Reduced Time to First Byte (TTFB)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">✓</span>
                    <span>Better Core Web Vitals scores</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle className="text-lg">
                  User Experience Benefits
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="text-accent">✓</span>
                    <span>Immediate visual feedback</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">✓</span>
                    <span>Personalized content when needed</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">✓</span>
                    <span>Smooth loading states with Suspense</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent">✓</span>
                    <span>No full-page loading spinners</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}

function DynamicContentSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card className="border-border bg-card">
        <CardHeader>
          <Skeleton className="h-4 w-24 mb-2" />
          <Skeleton className="h-6 w-32" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-4 w-full" />
        </CardContent>
      </Card>
      <Card className="border-border bg-card">
        <CardHeader>
          <Skeleton className="h-4 w-24 mb-2" />
          <Skeleton className="h-6 w-32" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-4 w-full" />
        </CardContent>
      </Card>
    </div>
  );
}
