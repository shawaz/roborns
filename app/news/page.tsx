import { PageIntro } from "@/components/collage/PageIntro";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "News — Roborns",
  description: "Roborns has no public announcements. Updates will appear when they can be verified.",
  path: "/news",
});

export default function NewsPage() {
  return (
    <article className="sheet">
      <PageIntro
        kicker="News"
        title={<>Nothing to <em>report.</em></>}
        lede="There are no project announcements on this site. A post will appear here only when it can be checked against a document or a photograph."
      />
    </article>
  );
}
