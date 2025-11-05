"use cache";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Code, Rocket } from "lucide-react";

async function getStaticData() {
  return {
    features: [
      {
        icon: BookOpen,
        title: "Documentation",
        description: "Comprehensive guides and API references",
        badge: "Cached",
      },
      {
        icon: Code,
        title: "Code Examples",
        description: "Real-world implementation patterns",
        badge: "Cached",
      },
      {
        icon: Rocket,
        title: "Best Practices",
        description: "Performance optimization tips",
        badge: "Cached",
      },
    ],
    generatedAt: new Date().toISOString(),
  };
}

export async function CachedContent() {
  const data = await getStaticData();

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        {data.features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Card key={index} className="border-border bg-card">
              <CardHeader>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <Icon className="h-6 w-6 text-accent" />
                  </div>
                  <Badge variant="secondary">{feature.badge}</Badge>
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>
      <Card className="border-border bg-card">
        <CardContent className="pt-6">
          <p className="text-sm text-muted-foreground">
            <strong>Cached at:</strong>{" "}
            {new Date(data.generatedAt).toLocaleString()}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            This content is cached and will remain the same across page
            refreshes until revalidation.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
