import { ClaimBadge } from "@/components/ClaimBadge";
import { PageIntro } from "@/components/collage/PageIntro";
import { PhaseRoadmap } from "@/components/PhaseRoadmap";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Project Status — Roborns",
  description: "A planned six-phase roadmap. Every phase is marked planned. Nothing is marked complete.",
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
    <article className="sheet">
      <PageIntro
        kicker="Status"
        title={<>Planned. <em>Not started in public.</em></>}
        lede="The roadmap is a sequence Roborns intends to follow. It is not a list of work already done. No permit below has a published status, date, or document."
      />
      <h2>Roadmap</h2>
      <PhaseRoadmap />
      <h2 style={{ marginTop: "2.5rem" }}>Permits and land</h2>
      <ul className="permit-list">
        {PERMITS.map((row) => (
          <li key={row} className="permit">
            <strong>{row}</strong> <ClaimBadge tag="Planned" />
          </li>
        ))}
      </ul>
    </article>
  );
}
