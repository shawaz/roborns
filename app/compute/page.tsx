import Image from "next/image";
import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { ENQUIRY_EMAIL } from "@/lib/company";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Colocation — Roborns",
  description: "Planned colocation: rack and cage space, power, liquid and seawater cooling, and connectivity. Pricing on request. No live hall.",
  path: "/compute",
});

export default function ComputePage() {
  return (
    <div className="page active" style={{ minHeight: "100vh" }}>
      <section className="product-hero">
        <div>
          <div className="hero-tag" style={{ color: "var(--accent)" }}>Compute</div>
          <h1>Colocation. <em>Not a rental desk.</em></h1>
          <p className="product-hero-body">
            The offer Roborns intends to lead with is colocation: rack and cage space, high-density power, liquid and seawater cooling, and connectivity. Contracts would run from a reserved cluster up to a whole hall. You would bring the GPUs. The price would be in rupees per kilowatt per month. It is not published, and there is no calculator, because there is no hall today.
          </p>
        </div>
        <div className="product-hero-right">
          <div className="meta-row">
            <span className="meta-key">In the plan</span>
            <span className="meta-val hi">Space, power, cooling, connectivity</span>
          </div>
          <div className="meta-row">
            <span className="meta-key">Price</span>
            <span className="meta-val">On request, when a hall exists</span>
          </div>
          <div className="meta-row">
            <span className="meta-key">GPU access</span>
            <span className="meta-val">On request, through a partner. No partner is named.</span>
          </div>
          <div className="meta-row">
            <span className="meta-key">Status</span>
            <span className="meta-val">Planned. Not operating.</span>
          </div>
        </div>
      </section>

      <div className="product-body" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "5rem" }}>
        <div>
          <div className="page-image-wrap">
            <Image src="/images/compute.webp" alt="Design visualisation of an immersion-cooled hall" fill sizes="(max-width: 900px) 100vw, 60vw" />
            <span className="design-caption">Design visualisation</span>
          </div>
          <section className="product-section">
            <h3>What this page will not tell you</h3>
            <p>
              It will not quote a rate, a power-usage figure, a heat-recovery percentage, or a certification. Those numbers are not backed, so they are not on the site.
            </p>
            <p>
              See the <Link href="/demo" style={{ color: "var(--accent)" }}>illustrative model</Link>. It is a drawing with made-up indexes, not a reading from a site.
            </p>
            <p className="todo-note">TODO: power source — grid connection, contracted MVA, and any renewable plan.</p>
            <p className="todo-note">TODO: when a pilot hall would be available. No date is set.</p>
            <p>Patents, if mentioned at all, are in preparation. None are granted on this page.</p>
          </section>
        </div>
        <div>
          <div style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", padding: "2.5rem" }}>
            <h3 style={{ fontSize: "1.6rem", marginBottom: "0.75rem" }}>Write to us</h3>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--muted)", lineHeight: 1.7, marginBottom: "1.5rem" }}>
              The form opens an email to {ENQUIRY_EMAIL}. It does not size a cluster or price an hour.
            </p>
            <LeadForm
              interest="Compute colocation"
              interests={["Compute colocation", "GPUs through a partner"]}
              config=""
              source="roborns.codelude.com/compute"
              initialOpen
              label="Send an enquiry →"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
