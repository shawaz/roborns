import { InvestorGate } from "@/components/InvestorGate";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Investors",
  description:
    "Roborns investor materials are available on request under NDA. This page is not a solicitation and promises no returns.",
  path: "/investors",
  noindex: true,
});

export default function InvestorsPage() {
  return (
    <InvestorGate
      eyebrow="Investors"
      title="Materials on request, under NDA."
      lede="There is no public offering on this website. The deck is available on request under NDA."
    />
  );
}
