import { pageMeta } from "@/lib/metadata";
import { EMAIL } from "@/lib/site";

export const metadata = pageMeta({
  title: "News",
  description:
    "Roborns is in early-stage development. No site, power, or offtake agreement has been contracted. Press contact is shawaz@roborns.com.",
  path: "/news",
});

export default function NewsPage() {
  return (
    <article className="wrap" style={{ paddingBottom: "4rem" }}>
      <header className="page-hero">
        <p className="eyebrow">News</p>
        <h1>One update, and no invented milestones.</h1>
        <p className="lede">
          There is no catalogue of contracts or financing. The note below is the status of the venture.
        </p>
      </header>
      <div className="news-list">
        <article>
          <time dateTime="2026-11">November 2026</time>
          <h2 style={{ fontSize: "2rem", margin: "0.6rem 0" }}>Roborns is in early-stage development</h2>
          <div className="prose">
            <p>
              Roborns is developing a seawater-cooled AI compute facility for coastal India. The venture is in design, feasibility, and site study, including early discussions with prospective site owners, technology vendors, and potential partners.
            </p>
            <p>
              No site, power supply, or offtake agreement has been contracted. Nothing is in production, and no date is committed.
            </p>
          </div>
        </article>
      </div>
      <p style={{ marginTop: "2rem" }}>
        Press enquiries: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
    </article>
  );
}
