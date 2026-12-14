import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { EMAIL, LEGAL_ENTITY } from "@/lib/site";

export const metadata = pageMeta({
  title: "Team",
  description: "Shawaz Sharif, founder of Roborns, and Alokk Deep. Roborns is a venture of Codelude Software Private Limited.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <article className="wrap" style={{ paddingBottom: "4rem" }}>
      <header className="page-hero">
        <p className="eyebrow">Team</p>
        <h1>The people named on the venture.</h1>
        <p className="lede">
          Roborns is developed by {LEGAL_ENTITY}.
        </p>
      </header>
      <div className="people">
        <article className="person">
          <h2 style={{ fontSize: "2rem" }}>Shawaz Sharif</h2>
          <p className="role">Founder</p>
          <p style={{ marginTop: "0.8rem", color: "var(--muted)" }}>
            {LEGAL_ENTITY}, India. Reaches the project at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </article>
        <article className="person">
          <h2 style={{ fontSize: "2rem" }}>Alokk Deep</h2>
        </article>
      </div>
      <p className="prose" style={{ marginTop: "2rem" }}>
        <Link href="/contact">Contact the team</Link>
      </p>
    </article>
  );
}
