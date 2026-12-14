import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "News — Roborns",
  description: "Roborns has no public announcements. Updates will appear when they can be verified.",
  path: "/news",
});

export default function NewsPage() {
  return (
    <div className="page" style={{ minHeight: "100vh" }}>
      <section className="contact-hero">
        <div className="hero-tag">News</div>
        <h1>Nothing to <em>report.</em></h1>
        <p className="contact-hero-body">
          There are no project announcements on this site. A post will appear here only when it can be checked against a document or a photograph.
        </p>
      </section>
      <div className="page-narrow">
        <p className="todo-note">TODO: the owner decides what, if anything, is ready to publish, and attaches the document or photograph.</p>
      </div>
    </div>
  );
}
