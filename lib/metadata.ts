import type { Metadata } from "next";
import { SITE_URL } from "./site";

const OG_ALT = "Roborns — seawater-cooled AI infrastructure in development";

export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const path = opts.path === "/" ? "/" : opts.path;
  const url = opts.path === "/" ? SITE_URL : `${SITE_URL}${opts.path}`;
  const socialTitle =
    opts.path === "/" ? opts.title : `${opts.title} — Roborns`;

  return {
    title: opts.path === "/" ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical: path },
    robots: opts.noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title: socialTitle,
      description: opts.description,
      url,
      siteName: "Roborns",
      type: "website",
      locale: "en_IN",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: OG_ALT }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: opts.description,
      images: ["/og.png"],
    },
  };
}
