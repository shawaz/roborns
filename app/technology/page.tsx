import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { COOLANT, COOLING, HEAT_REUSE, IP, PUE_TARGET, SCALE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Technology",
  description:
    "How the Roborns concept is designed to work: liquid cooling, warm-water heat reuse, LT-MED desalination, and brine handling. Status is in development.",
  path: "/technology",
});

const BLOCKS = [
  {
    title: "1 · Seawater",
    status: "Site not selected",
    text: "A coastal intake would bring seawater to the facility. The site is still in study. Nothing has been built.",
  },
  {
    title: "2 · Compute hall",
    status: "In design",
    text: `Servers would be cooled with ${COOLING}. The hall is sized as ${SCALE}. Efficiency is stated only as a ${PUE_TARGET}, which is a design target, not a measurement.`,
  },
  {
    title: "3 · Warm-water loop",
    status: "Temperature not fixed",
    text: `Heat is carried out of the hall by a ${COOLANT}. Pages on this site do not quote a coolant temperature.`,
  },
  {
    title: "4 · Desalination",
    status: "In design",
    text: HEAT_REUSE + " Freshwater volume is a design question for the feasibility study, not a published capacity.",
  },
  {
    title: "5 · Brine",
    status: "In development",
    text: "Concentrated brine would be handled on site, starting with salt. Other salts may be studied later. Zero liquid discharge is not claimed, and nothing is produced today.",
  },
];

export default function TechnologyPage() {
  return (
    <article className="wrap" style={{ paddingBottom: "4rem" }}>
      <header className="page-hero">
        <p className="eyebrow">Technology</p>
        <h1>One heat path, drawn honestly.</h1>
        <p className="lede">
          The strip is the path. The notes under it say what is decided and what is still open.
        </p>
      </header>

      <div className="diagram" aria-hidden="true">
        <span className="node">Seawater</span>
        <span className="arrow" aria-hidden="true">→</span>
        <span className="node">Liquid cooling</span>
        <span className="arrow" aria-hidden="true">→</span>
        <span className="node">Warm water</span>
        <span className="arrow" aria-hidden="true">→</span>
        <span className="node">LT-MED</span>
        <span className="arrow" aria-hidden="true">→</span>
        <span className="node">Brine, starting with salt</span>
      </div>
      <p className="fine" style={{ margin: "-1.2rem 0 1.6rem" }}>
        Membrane desalination (RO) is a possible add-on, not the heat-reuse step.
      </p>

      <ol className="steps" aria-label="How the design is meant to work">
        {BLOCKS.map((block, index) => (
          <li key={block.title}>
            <span className="num">0{index + 1}</span>
            <h3>
              {block.title.replace(/^\d · /, "")}
              <span style={{ display: "block", marginTop: "0.25rem", color: "var(--accent)", fontFamily: "var(--font-mono), ui-monospace, monospace", fontSize: "0.72rem", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500 }}>
                {block.status}
              </span>
            </h3>
            <p>{block.text}</p>
          </li>
        ))}
      </ol>

      <div className="prose" style={{ marginTop: "2.5rem" }}>
        <p>{IP} The public efficiency figure is a {PUE_TARGET}, and the coolant is described only as warm water.</p>
        <p>
          <Link href="/server">Compute</Link>, <Link href="/water">water</Link>, and <Link href="/mineral">minerals</Link> each say the same thing in more detail.
        </p>
      </div>
    </article>
  );
}
