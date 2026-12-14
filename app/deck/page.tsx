import { InvestorGate } from "@/components/InvestorGate";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Deck",
  description: "The Roborns deck is available on request under NDA. This page is not an offer of securities.",
  path: "/deck",
  noindex: true,
});

export default function DeckPage() {
  return (
    <InvestorGate
      eyebrow="Investors"
      title="Deck available on request under NDA."
      lede="The investor deck and supporting materials are shared under a non-disclosure agreement. They are not published on this website."
    />
  );
}
