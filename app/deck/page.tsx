import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/collage/PageIntro";
import { ENQUIRY_EMAIL } from "@/lib/company";

export const metadata: Metadata = {
  title: "Deck — Roborns",
  description: "The Roborns deck is not published.",
  // Stays noindex after the site-wide preview switch in app/layout.tsx is flipped.
  robots: { index: false, follow: false },
  alternates: { canonical: "/investors" },
};

export default function DeckPage() {
  return (
    <article className="sheet">
      <PageIntro
        kicker="Not published"
        title={<>This deck is <em>offline.</em></>}
        lede={`The deck is not published. Investor materials are available only under an NDA. Email ${ENQUIRY_EMAIL}. This page is not an offer of securities and states no return.`}
      />
      <Link href="/investors" className="btn">Request materials</Link>
    </article>
  );
}
