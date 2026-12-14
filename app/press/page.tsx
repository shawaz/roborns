import Link from "next/link";
import { PageIntro } from "@/components/collage/PageIntro";
import { ENQUIRY_EMAIL } from "@/lib/company";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Press — Roborns",
  description: "Press contact for Roborns. The project is an early-stage concept and nothing is built.",
  path: "/press",
});

export default function PressPage() {
  return (
    <article className="sheet">
      <PageIntro
        kicker="Press"
        title={<>Press <em>kit.</em></>}
        lede="Roborns is an early-stage concept for a coastal AI data centre that would turn server heat into fresh water and recover minerals from brine. The plan is designed for zero liquid discharge. Nothing is built. The exact plot stays under NDA."
      />
      <p className="prose">
        Press contact: <Link href={`mailto:${ENQUIRY_EMAIL}`}>{ENQUIRY_EMAIL}</Link>
      </p>
    </article>
  );
}
