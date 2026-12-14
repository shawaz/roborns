import Link from "next/link";
import { PageIntro } from "@/components/collage/PageIntro";
import { LegalIdentity } from "@/components/LegalDocument";
import { THESIS } from "@/lib/phases";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "About — Roborns",
  description: "Roborns is a pre-revenue plan operated by Codelude Software Private Limited. Nothing is built.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <article className="sheet">
      <PageIntro
        kicker="About"
        title={<>A plan, <em>not a plant.</em></>}
        lede={`${THESIS} The company is pre-revenue. No hall is operating.`}
      />
      <div className="prose">
        <p>
          Seawater would be drawn in and kept in the process. The plan is designed for zero liquid discharge. Nothing is sent back to the sea. That is a design goal.
        </p>
      </div>
      <LegalIdentity />
      <p>
        <Link href="/careers">Careers</Link>
        {" · "}
        <Link href="/roadmap">Roadmap</Link>
      </p>
    </article>
  );
}
