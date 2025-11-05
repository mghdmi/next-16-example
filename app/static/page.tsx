"use cache";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Database, Zap } from "lucide-react";

async function getCachedData() {
  return {
    posts: [
      {
        id: 1,
        title: "Understanding Cache Components",
        excerpt: 'Learn how to use the new "use cache" directive in Next.js 16',
        category: "Tutorial",
      },
      {
        id: 2,
        title: "Performance Optimization",
        excerpt: "Maximize your app performance with strategic caching",
        category: "Performance",
      },
      {
        id: 3,
        title: "Static vs Dynamic Content",
        excerpt: "Understanding the tradeoffs between caching strategies",
        category: "Concepts",
      },
    ],
    stats: {
      totalPosts: 42,
      totalViews: 15234,
      cacheHitRate: 98.5,
    },
    generatedAt: new Date().toISOString(),
  };
}

export default async function StaticPage() {
  const data = await getCachedData();

  return (
    <main className="container mx-auto px-4 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <Badge className="mb-4 bg-accent text-accent-foreground">
            Fully Cached
          </Badge>
          <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">
            Static Page with Cache Components
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            This entire page is cached using the "use cache" directive at the
            file level. All content is prerendered and served instantly from the
            cache.
          </p>
        </div>

        <div className="mb-12 grid gap-6 md:grid-cols-3">
          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
              <Database className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{data.stats.totalPosts}</div>
              <p className="text-xs text-muted-foreground">
                Cached from database
              </p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Views</CardTitle>
              <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {data.stats.totalViews.toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                Aggregated metrics
              </p>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Cache Hit Rate
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {data.stats.cacheHitRate}%
              </div>
              <p className="text-xs text-muted-foreground">
                Optimal performance
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mb-12">
          <h2 className="mb-6 text-2xl font-bold">Cached Blog Posts</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.posts.map((post) => (
              <Card key={post.id} className="border-border bg-card">
                <CardHeader>
                  <Badge variant="secondary" className="mb-2 w-fit">
                    {post.category}
                  </Badge>
                  <CardTitle className="text-lg">{post.title}</CardTitle>
                  <CardDescription>{post.excerpt}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>How This Page is Cached</CardTitle>
            <CardDescription>
              The "use cache" directive at the top of the file caches the entire
              page
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg bg-muted p-4">
              <pre className="text-sm font-mono overflow-x-auto">
                <code>{`'use cache'

export default async function StaticPage() {
  const data = await getCachedData()
  return <div>{/* Cached content */}</div>
}

// Benefits:
// ✓ Instant page loads
// ✓ Reduced server load
// ✓ Lower database queries
// ✓ Better SEO performance`}</code>
              </pre>
            </div>
            <div className="mt-4 rounded-lg bg-accent/10 p-4">
              <p className="text-sm text-accent-foreground">
                <strong>Generated at:</strong>{" "}
                {new Date(data.generatedAt).toLocaleString()}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                This timestamp shows when the page was last cached. Refresh to
                see it remains the same until revalidation.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
