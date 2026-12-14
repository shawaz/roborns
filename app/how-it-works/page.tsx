import Link from "next/link";
import { PhaseRoadmap } from "@/components/PhaseRoadmap";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "How It Works — Roborns",
  description: "A planned sequence: seawater intake, immersion compute, LT-MED, then a minerals lab. No plant is operating.",
  path: "/how-it-works",
});

const STEPS = [
  { n: "01", title: "Intake", text: "Seawater would be drawn to a coastal site. The plot, the intake, and the outfall are not permitted or built." },
  { n: "02", title: "Compute", text: "GPUs would sit in immersion coolant, cooled by seawater. Colocation means the customer brings the machines. Roborns would provide space, power, and cooling." },
  { n: "03", title: "Heat", text: "Immersion cooling leaves warm water, not steam. That warmth is what a later distillation step would use. No recovery percentage is published." },
  { n: "04", title: "LT-MED", text: "Low-temperature multi-effect distillation would evaporate seawater with that warmth. It is phase four of the plan, not a plant you can buy water from." },
  { n: "05", title: "Brine", text: "What remains is brine. A later lab would look at sodium chloride, magnesium hydroxide, potassium chloride, and bromine. That lab is not built." },
];

export default function HowItWorksPage() {
  return (
    <div className="page" style={{ minHeight: "100vh" }}>
      <section className="contact-hero">
        <div className="hero-tag">Process</div>
        <h1>How it <em>would</em> work.</h1>
        <p className="contact-hero-body">
          A sequence on paper. The drawing below is a design visualisation, not a photograph of a site.
        </p>
      </section>
      <div className="page-narrow">
        <div className="flow-diagram" aria-hidden="true">
          <span>Sea</span><span>Compute</span><span>Heat</span><span>LT-MED</span><span>Brine</span>
        </div>
        <p className="design-inline">Design visualisation</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "var(--card-border)", border: "1px solid var(--card-border)", margin: "2rem 0 3rem" }}>
          {STEPS.map((step) => (
            <div key={step.n} className="flow-step">
              <div className="phase-id">{step.n}</div>
              <h2 style={{ fontSize: "1.7rem" }}>{step.title}</h2>
              <p className="prose" style={{ margin: 0 }}>{step.text}</p>
            </div>
          ))}
        </div>
        <h2>Where this sits in time</h2>
        <PhaseRoadmap />
        <p style={{ marginTop: "2rem" }}>
          <Link href="/compute" className="btn-outline">Colocation</Link>
        </p>
      </div>
    </div>
  );
}
