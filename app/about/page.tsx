import Link from "next/link";
import { LegalIdentity } from "@/components/LegalDocument";
import { THESIS } from "@/lib/phases";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "About — Roborns",
  description: "Roborns is a pre-revenue plan operated by Codelude Software Private Limited. Team names are not published.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="page" style={{ minHeight: "100vh" }}>
      <section className="contact-hero">
        <div className="hero-tag">About</div>
        <h1>A plan, <em>not a plant.</em></h1>
        <p className="contact-hero-body">{THESIS} The company is pre-revenue. No hall is operating.</p>
      </section>
      <div className="page-narrow">
        <h2>Team</h2>
        <p className="todo-note" style={{ marginBottom: "2rem" }}>
          TODO: founders, advisors, photographs, and profiles. No person is named here.
        </p>
        <LegalIdentity />
        <p>
          <Link href="/careers" style={{ color: "var(--accent)" }}>Careers</Link>
          {" · "}
          <Link href="/roadmap" style={{ color: "var(--accent)" }}>Roadmap</Link>
        </p>
      </div>
    </div>
  );
}
