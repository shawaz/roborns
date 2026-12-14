import { PageIntro } from "@/components/collage/PageIntro";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Partners — Roborns",
  description: "Roborns names a partner only after that organisation has agreed in writing.",
  path: "/partners",
});

export default function PartnersPage() {
  return (
    <article className="sheet">
      <PageIntro
        kicker="Partners"
        title={<>Nobody is <em>listed</em> yet.</>}
        lede="A name appears here only after that organisation has agreed in writing. Nobody is listed yet."
      />
    </article>
  );
}
