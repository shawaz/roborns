import Link from "next/link";
import { PageIntro } from "@/components/collage/PageIntro";
import { LegalIdentity, LegalSections, LegalUpdatedLine } from "@/components/LegalDocument";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Terms of Service — Roborns",
  description: "Terms of service, service level agreement, and intellectual property terms for Roborns.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="sheet">
      <PageIntro
        kicker="Terms"
        title={<>Terms of <em>service.</em></>}
        lede="Contract terms, the service level agreement, and intellectual property for Roborns services."
      />
      <LegalUpdatedLine />
      <LegalIdentity />
      <LegalSections ids={["terms", "sla", "ip", "law", "disclaimer"]} />
      <p className="note">
        Data handling is described in the <Link href="/privacy">privacy policy</Link>.
        {" "}The sections are also collected on the <Link href="/legal">legal page</Link>.
      </p>
    </article>
  );
}
