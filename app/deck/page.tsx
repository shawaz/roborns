import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Deck — Roborns",
  description: "The Roborns deck is not published.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/investors" },
};

export default function DeckPage() {
  return (
    <div className="page" style={{ minHeight: "70vh", display: "flex", alignItems: "center" }}>
      <section className="contact-hero">
        <div className="hero-tag">Not published</div>
        <h1>This deck is offline.</h1>
        <p className="contact-hero-body">
          The deck is not published. Investor materials are available only under an NDA. Email roborns@codelude.com. This page is not an offer of securities and states no return.
        </p>
        <Link href="/investors" className="btn-primary">Request materials →</Link>
      </section>
    </div>
  );
}
