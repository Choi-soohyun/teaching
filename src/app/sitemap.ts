import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { getColumns, getProducts, hrefFor } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, columns] = await Promise.all([getProducts(), getColumns()]);

  const staticPages: MetadataRoute.Sitemap = ["/", "/products", "/products/course", "/products/ebook", "/products/live", "/columns", "/about"].map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: path === "/" ? "daily" : "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));

  return [
    ...staticPages,
    ...products.map((p) => ({
      url: absoluteUrl(hrefFor(p)),
      lastModified: p.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
    ...columns.map((c) => ({
      url: absoluteUrl(`/columns/${c.slug}`),
      lastModified: c.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
