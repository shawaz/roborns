import Image from "next/image";
import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { ClaimBadge } from "@/components/ClaimBadge";

export default function WaterPage() {
  return (
    <div className="page active" style={{ minHeight: "100vh" }}>
      <section className="product-hero">
        <div>
          <div className="hero-tag" style={{ color: "#85B7EB" }}>Water · phase four</div>
          <h1>Distillation, <em>after the hall.</em></h1>
          <p className="product-hero-body">
            The planned water step is low-temperature multi-effect distillation (LT-MED). Hot water from the compute equipment, around the temperature immersion cooling already produces, would evaporate seawater under vacuum. It is not steam-driven vapour compression, and it is not running.
          </p>
        </div>
        <div className="product-hero-right">
          <div className="meta-row">
            <span className="meta-key">Place in the plan</span>
            <span className="meta-val hi">Phase 4 <ClaimBadge tag="Planned" /></span>
          </div>
          <div className="meta-row">
            <span className="meta-key">For sale today</span>
            <span className="meta-val">Nothing</span>
          </div>
          <div className="meta-row">
            <span className="meta-key">Price</span>
            <span className="meta-val">Not published</span>
          </div>
        </div>
      </section>

      <div className="product-body" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "5rem" }}>
        <div>
          <div className="page-image-wrap">
            <Image src="/images/water.webp" alt="Design visualisation of seawater" fill sizes="(max-width: 900px) 100vw, 60vw" />
            <span className="design-caption">Design visualisation</span>
          </div>
          <section className="product-section">
            <h3>What we will not claim</h3>
            <p>
              There is no water plant, no municipal contract, and no public price in rupees or dollars. Efficiency, daily volume, and carbon savings are engineering work for a signed basis of design. Until that exists, this page does not quote them.
            </p>
            <p>
              Colocation comes first. Water is a later phase, meant to use heat the hall would otherwise throw away.
            </p>
            <p className="todo-note">TODO: a date for a water pilot, only after a compute phase exists.</p>
          </section>
        </div>
        <div>
          <div style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", padding: "2.5rem" }}>
            <h3 style={{ fontSize: "1.6rem", marginBottom: "0.75rem" }}>Ask about the plan</h3>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--muted)", lineHeight: 1.7, marginBottom: "1.5rem" }}>
              This is a conversation about a future pilot, not an order form.
            </p>
            <LeadForm
              interest="Water pilot"
              config=""
              source="roborns.com/water"
              initialOpen
              label="Send a question →"
            />
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--muted)", marginTop: "1rem" }}>
              <Link href="mailto:water@roborns.com" style={{ color: "var(--accent)" }}>water@roborns.com</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
