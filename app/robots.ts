import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/**
 * LAUNCH SWITCH — paired with metadata.robots in app/layout.tsx.
 * Before a public launch, allow "/" and restore the sitemap line.
 * The deck page keeps its own noindex in app/deck/page.tsx.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: "/",
    },
  };
}
