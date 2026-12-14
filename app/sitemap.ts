import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/company";

export const dynamic = "force-static";

const PATHS = [
  "/",
  "/compute",
  "/water",
  "/mineral",
  "/how-it-works",
  "/demo",
  "/roadmap",
  "/about",
  "/careers",
  "/contact",
  "/investors",
  "/help",
  "/news",
  "/partners",
  "/press",
  "/sustainability",
  "/legal",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    lastModified: new Date("2026-07-05"),
  }));
}
