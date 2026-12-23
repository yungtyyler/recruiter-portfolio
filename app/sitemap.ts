import type { MetadataRoute } from "next";

const BASE_ADDRESS = process.env.BASE_ADDRESS ?? "https://tylervarzeas.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const routes = [{ path: "", priority: 1, changeFrequency: "weekly" as const }].map((route) => ({
    url: `${BASE_ADDRESS}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  return [...routes];
}
