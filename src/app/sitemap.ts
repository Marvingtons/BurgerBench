import type { MetadataRoute } from "next";
import { SITE } from "@/data/locations";

const ROUTES = [
  { path: "", priority: 1 },
  { path: "/menu", priority: 0.9 },
  { path: "/beer", priority: 0.8 },
  { path: "/locations", priority: 0.9 },
  { path: "/group-dining", priority: 0.7 },
  { path: "/local", priority: 0.6 },
  { path: "/press", priority: 0.5 },
  { path: "/jobs", priority: 0.5 },
  { path: "/contact", priority: 0.6 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map(({ path, priority }) => ({
    url: `${SITE.url}${path}`,
    lastModified,
    changeFrequency: path === "/beer" ? "weekly" : "monthly",
    priority,
  }));
}
