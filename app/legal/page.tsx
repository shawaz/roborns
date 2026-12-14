import Link from "next/link";
import { PageIntro } from "@/components/collage/PageIntro";
import { LegalIdentity, LegalSections, LegalUpdatedLine } from "@/components/LegalDocument";
import { ENQUIRY_EMAIL } from "@/lib/company";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Legal — Roborns",
  description: "Terms of service, privacy policy, service level agreement, and intellectual property terms for Roborns.",
  path: "/legal",
});

export default function LegalPage() {
  return (
    <article className="sheet">
      <PageIntro
        kicker="Legal"
        title={<>Terms and <em>policies.</em></>}
        lede="Governing documents for Roborns infrastructure services, data handling, and contractual obligations. Publishing them is not a representation that a hall is available."
      />
      <LegalUpdatedLine />
      <LegalIdentity />
      <p className="note">
        <Link href="/terms">Terms of service</Link>
        {" · "}
        <Link href="/privacy">Privacy policy</Link>
        {" · "}
        <a href="#sla">Service level agreement</a>
        {" · "}
        <a href="#ip">Intellectual property</a>
      </p>
      <LegalSections />
      <p className="note">
        For legal enquiries, write to <Link href={`mailto:${ENQUIRY_EMAIL}`}>{ENQUIRY_EMAIL}</Link>
        {" "}or visit the <Link href="/help">help page</Link>.
      </p>
    </article>
  );
}
