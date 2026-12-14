import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Sustainability — Roborns",
  description: "Roborns will publish water, energy, and brine figures only with a method and a baseline. None are published now.",
  path: "/sustainability",
});

export default function SustainabilityPage() {
  return (
    <div className="page" style={{ minHeight: "100vh" }}>
      <section className="contact-hero">
        <div className="hero-tag">Sustainability</div>
        <h1>No figures <em>yet.</em></h1>
        <p className="contact-hero-body">
          A coastal hall that keeps server heat for distillation is the idea. Until something is built and measured, this page does not state a power-usage number, a recovery percentage, or a carbon saving.
        </p>
      </section>
      <div className="page-narrow prose">
        <p>
          When numbers are published, each one will name its method and, for carbon, the baseline it is compared with. A number without that context will not be posted.
        </p>
        <p className="todo-note">TODO: first measured dataset, after a phase is actually running.</p>
      </div>
    </div>
  );
}
