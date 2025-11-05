import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, TrendingUp } from "lucide-react";

async function getUserSpecificData() {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    metrics: [
      {
        icon: Activity,
        title: "Active Sessions",
        value: Math.floor(Math.random() * 1000) + 500,
        badge: "Live",
      },
      {
        icon: TrendingUp,
        title: "Current Load",
        value: `${(Math.random() * 100).toFixed(1)}%`,
        badge: "Live",
      },
    ],
    timestamp: new Date().toISOString(),
  };
}

export async function DynamicContent() {
  const data = await getUserSpecificData();

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        {data.metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} className="border-border bg-card">
              <CardHeader>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-destructive/10">
                    <Icon className="h-6 w-6 text-destructive" />
                  </div>
                  <Badge className="bg-destructive text-destructive-foreground">
                    {metric.badge}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{metric.title}</CardTitle>
                <CardDescription className="text-2xl font-bold text-foreground">
                  {metric.value}
                </CardDescription>
              </CardHeader>
            </Card>
          );
        })}
      </div>
      <Card className="border-border bg-card">
        <CardContent className="pt-6">
          <p className="text-sm text-muted-foreground">
            <strong>Updated at:</strong>{" "}
            {new Date(data.timestamp).toLocaleString()}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            This content is fetched fresh on every page load and will change
            when you refresh.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
