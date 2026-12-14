import Link from "next/link";
import { PageIntro } from "@/components/collage/PageIntro";
import { LegalIdentity, LegalSections, LegalUpdatedLine } from "@/components/LegalDocument";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Privacy Policy — Roborns",
  description: "How Codelude Software Private Limited collects and handles personal data for Roborns.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <article className="sheet">
      <PageIntro
        kicker="Privacy"
        title={<>Privacy <em>policy.</em></>}
        lede="How personal data is collected and used for Roborns."
      />
      <LegalUpdatedLine />
      <LegalIdentity />
      <LegalSections ids={["privacy"]} />
      <p className="note">
        The full set of terms is on the <Link href="/legal">legal page</Link>
        {" "}and the <Link href="/terms">terms page</Link>.
      </p>
    </article>
  );
}
