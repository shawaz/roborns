import { PhaseRoadmap } from "@/components/PhaseRoadmap";
import { ClaimBadge } from "@/components/ClaimBadge";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Project Status — Roborns",
  description: "A planned six-phase roadmap and an empty permit tracker. Nothing is marked complete.",
  path: "/roadmap",
});

const PERMITS = [
  "Coastal Regulation Zone clearance",
  "State Pollution Control Board consent",
  "Power connection",
  "Land",
  "Engineering, procurement, and construction",
];

export default function StatusPage() {
  return (
    <div className="page" style={{ minHeight: "100vh" }}>
      <section className="contact-hero">
        <div className="hero-tag">Status</div>
        <h1>Planned. <em>Not started in public.</em></h1>
        <p className="contact-hero-body">
          The roadmap is a sequence Roborns intends to follow. It is not a list of work already done. The permit lines underneath have no dates and no documents.
        </p>
      </section>
      <div className="page-narrow">
        <h2>Roadmap</h2>
        <PhaseRoadmap />
        <h2 style={{ marginTop: "3rem" }}>Permits and land</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "var(--card-border)", border: "1px solid var(--card-border)" }}>
          {PERMITS.map((row) => (
            <div key={row} style={{ background: "var(--card-bg)", padding: "1.2rem 1.4rem", display: "flex", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
              <div>
                <div style={{ fontWeight: 600 }}>{row}</div>
                <p className="todo-note">TODO: status, date, and a document. None recorded.</p>
              </div>
              <ClaimBadge tag="Planned" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
