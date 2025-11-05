"use cache";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { cacheLife } from "next/cache";

type BannerItem = {
  id: number;
  src: string;
  title: string;
  link: string;
};

type DiscountProduct = {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  category: string;
};

type NormalProduct = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: string;
};

type AmazingProduct = {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  badge: string;
  category: string;
};

type Section = {
  type: "banner" | "carousel_discount" | "carousel_normal" | "carousel_amazing";
  data: BannerItem[] | DiscountProduct[] | NormalProduct[] | AmazingProduct[];
};

type SectionsData = {
  sections: Section[];
  location: {
    lat: number;
    lon: number;
  };
  timestamp: string;
};

async function getSectionsData(): Promise<SectionsData> {
  const baseUrl = "http://localhost:5008";
  const res = await fetch(`${baseUrl}/api/home?lat=35.6892&lon=51.3890`);

  if (!res.ok) {
    throw new Error("Failed to fetch sections data");
  }

  return res.json();
}

function BannerSection({ data }: { data: BannerItem[] }) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Featured Banners</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {data.map((banner) => (
          <Card
            key={banner.id}
            className="overflow-hidden group cursor-pointer"
          >
            <div className="relative h-48 md:h-64">
              <Image
                src={banner.src || "/placeholder.svg"}
                alt={banner.title}
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <h3 className="text-white text-xl font-semibold">
                  {banner.title}
                </h3>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function DiscountCarousel({ data }: { data: DiscountProduct[] }) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Discount Products</h2>
      <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {data.map((product) => (
          <Card
            key={product.id}
            className="overflow-hidden group cursor-pointer"
          >
            <div className="relative h-48">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
              <Badge className="absolute top-2 right-2 bg-red-500 hover:bg-red-600">
                -{product.discount}%
              </Badge>
            </div>
            <div className="p-4 space-y-2">
              <p className="text-sm text-muted-foreground">
                {product.category}
              </p>
              <h3 className="font-semibold line-clamp-1">{product.name}</h3>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold">${product.price}</span>
                <span className="text-sm text-muted-foreground line-through">
                  ${product.originalPrice}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function NormalCarousel({ data }: { data: NormalProduct[] }) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Popular Products</h2>
      <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {data.map((product) => (
          <Card
            key={product.id}
            className="overflow-hidden group cursor-pointer"
          >
            <div className="relative h-48">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
            </div>
            <div className="p-4 space-y-2">
              <p className="text-sm text-muted-foreground">
                {product.category}
              </p>
              <h3 className="font-semibold line-clamp-1">{product.name}</h3>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold">${product.price}</span>
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500">★</span>
                  <span className="text-sm">{product.rating}</span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function AmazingCarousel({ data }: { data: AmazingProduct[] }) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Amazing Deals</h2>
      <div className="grid gap-4 grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {data.map((product) => (
          <Card
            key={product.id}
            className="overflow-hidden group cursor-pointer border-2 border-primary/20"
          >
            <div className="relative h-48">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover transition-transform group-hover:scale-105"
              />
              <Badge className="absolute top-2 left-2 bg-primary">
                {product.badge}
              </Badge>
              <Badge className="absolute top-2 right-2 bg-red-500 hover:bg-red-600">
                -{product.discount}%
              </Badge>
            </div>
            <div className="p-4 space-y-2">
              <p className="text-sm text-muted-foreground">
                {product.category}
              </p>
              <h3 className="font-semibold line-clamp-1">{product.name}</h3>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-primary">
                  ${product.price}
                </span>
                <span className="text-sm text-muted-foreground line-through">
                  ${product.originalPrice}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

async function SectionsContent() {
  const data = await getSectionsData();
  const now = new Date().toISOString();

  return (
    <div className="space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-balance">
          Prerendered Sections Page - rendered at {now}
        </h1>
        <p className="text-lg text-muted-foreground text-pretty">
          This page demonstrates Next.js 16's{" "}
          <code className="px-2 py-1 bg-muted rounded text-sm">
            'use cache'
          </code>{" "}
          directive for prerendering. The entire page is cached at build time,
          including the API call.
        </p>
        <Card className="p-4 bg-muted/50">
          <div className="space-y-2">
            <p className="text-sm font-medium">Cache Information:</p>
            <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
              <li>
                Location: {data.location.lat}, {data.location.lon}
              </li>
              <li>Fetched at: {new Date(data.timestamp).toLocaleString()}</li>
              <li>Total sections: {data.sections.length}</li>
            </ul>
          </div>
        </Card>
      </div>

      {data.sections.map((section, index) => {
        switch (section.type) {
          case "banner":
            return (
              <BannerSection key={index} data={section.data as BannerItem[]} />
            );
          case "carousel_discount":
            return (
              <DiscountCarousel
                key={index}
                data={section.data as DiscountProduct[]}
              />
            );
          case "carousel_normal":
            return (
              <NormalCarousel
                key={index}
                data={section.data as NormalProduct[]}
              />
            );
          case "carousel_amazing":
            return (
              <AmazingCarousel
                key={index}
                data={section.data as AmazingProduct[]}
              />
            );
          default:
            return null;
        }
      })}

      <Card className="p-6 bg-primary/5 border-primary/20">
        <h3 className="text-xl font-semibold mb-4">
          How This Works in Next.js 16
        </h3>
        <div className="space-y-4 text-sm">
          <div>
            <p className="font-medium mb-2">
              1. Page-Level Caching with 'use cache':
            </p>
            <pre className="bg-muted p-3 rounded overflow-x-auto">
              <code>{`'use cache'

export default async function Page() {
  const data = await fetch('/api/sections')
  return <div>{/* render data */}</div>
}`}</code>
            </pre>
          </div>
          <div>
            <p className="font-medium mb-2">2. API Route Returns Data:</p>
            <pre className="bg-muted p-3 rounded overflow-x-auto">
              <code>{`export async function GET() {
  return NextResponse.json({ sections: [...] })
}`}</code>
            </pre>
          </div>
          <div>
            <p className="font-medium mb-2">3. Benefits:</p>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
              <li>Entire page is prerendered at build time</li>
              <li>API call happens during build, not on each request</li>
              <li>Instant page loads for users</li>
              <li>
                Can be revalidated using revalidateTag() or time-based
                revalidation
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default async function Home() {
  cacheLife({ revalidate: 30 });

  return (
    <div className="container mx-auto px-4 py-12">
      <SectionsContent />
    </div>
  );
}
