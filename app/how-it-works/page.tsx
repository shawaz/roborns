import Link from "next/link";
import { HeatExchanger } from "@/components/collage/HeatExchanger";
import { PageIntro } from "@/components/collage/PageIntro";
import { PaperFigure } from "@/components/collage/PaperFigure";
import { PhaseRoadmap } from "@/components/PhaseRoadmap";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "How It Works — Roborns",
  description: "A planned sequence: seawater intake, immersion compute, a heat exchanger whose fluids never mix, distillation, then salt. No plant is operating.",
  path: "/how-it-works",
  image: "/art/intake-960.webp",
});

const STEPS = [
  {
    n: "01",
    title: "Intake",
    text: "Seawater would be drawn in at the coast. It is intake only. Nothing is sent back to the sea. The plot and the intake are not permitted or built.",
  },
  {
    n: "02",
    title: "Compute",
    text: "GPUs would sit in dielectric fluid, which takes their heat directly. Colocation means the customer brings the machines. Roborns would provide space, power, and cooling.",
  },
  {
    n: "03",
    title: "Exchanger",
    text: "Dielectric fluid and seawater would flow in separate, opposite channels of a titanium heat exchanger. Heat crosses the thin plates. The two fluids never mix.",
  },
  {
    n: "04",
    title: "Heat pump",
    text: "Distillation needs hotter heat than coolant usually gives. The design bridges that gap with a heat pump. That is a design choice, not a measured result.",
  },
  {
    n: "05",
    title: "Distillation",
    text: "Warmed seawater would feed low-temperature multi-effect distillation and become fresh water. It is a later phase, not a plant you can buy water from.",
  },
  {
    n: "06",
    title: "Salt",
    text: "The plan is designed for zero liquid discharge. What remains would be crystallised, starting with salt, so no water goes back to the sea. That is a design goal. The lab is not built.",
  },
];

export default function HowItWorksPage() {
  return (
    <article className="sheet">
      <PageIntro
        kicker="Process"
        title={<>How it <em>would</em> work.</>}
        lede="A sequence on paper. Every picture is a design visualisation, not a photograph of a site."
      />
      <PaperFigure
        name="intake"
        alt="Paper collage of a single seawater intake drawing water toward a coastal campus"
        sizes="(max-width: 800px) 92vw, 70vw"
        sticker="Seawater in"
        note="Intake only."
      />
      <div className="stack" style={{ marginTop: "1.5rem" }}>
        {STEPS.map((step) => (
          <section key={step.n} className="card">
            <p className="phase-id">{step.n}</p>
            <h2>{step.title}</h2>
            <p className="note">{step.text}</p>
          </section>
        ))}
      </div>
      <div style={{ marginTop: "1.5rem" }}>
        <HeatExchanger />
      </div>
      <h2 style={{ marginTop: "2.5rem" }}>Where this sits in time</h2>
      <PhaseRoadmap />
      <p className="actions">
        <Link href="/compute" className="btn-ghost">Colocation</Link>
      </p>
    </article>
  );
}
