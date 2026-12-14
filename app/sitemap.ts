import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Indexable pages only. /deck and /investors are noindex and omitted. */
const PATHS = [
  "",
  "/about",
  "/technology",
  "/roadmap",
  "/team",
  "/contact",
  "/server",
  "/water",
  "/mineral",
  "/career",
  "/news",
  "/help",
  "/legal",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-14");
  return PATHS.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
