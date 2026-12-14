import Image from "next/image";
import Link from "next/link";
import { LeadForm } from "@/components/LeadForm";
import { ClaimBadge } from "@/components/ClaimBadge";

const PRODUCTS = ["Sodium chloride", "Magnesium hydroxide", "Potassium chloride", "Bromine"];

export default function MineralPage() {
  return (
    <div className="page active" style={{ minHeight: "100vh" }}>
      <section className="product-hero">
        <div>
          <div className="hero-tag" style={{ color: "#c8b4f8" }}>Minerals · phase five</div>
          <h1>A lab, <em>not a catalogue.</em></h1>
          <p className="product-hero-body">
            After a water pilot, the plan is a small chemical lab to look at salts in the brine. The intended set is sodium chloride, magnesium hydroxide, potassium chloride, and bromine. There is no production, no price per tonne, and no delivery window.
          </p>
        </div>
        <div className="product-hero-right">
          <div className="meta-row">
            <span className="meta-key">Place in the plan</span>
            <span className="meta-val hi">Phase 5 <ClaimBadge tag="Planned" /></span>
          </div>
          <div className="meta-row">
            <span className="meta-key">For sale today</span>
            <span className="meta-val">Nothing</span>
          </div>
        </div>
      </section>

      <div className="product-body" style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "5rem" }}>
        <div>
          <div className="page-image-wrap">
            <Image src="/images/minerals.webp" alt="Design visualisation of salt crystals" fill sizes="(max-width: 900px) 100vw, 60vw" />
            <span className="design-caption">Design visualisation</span>
          </div>
          <section className="product-section">
            <h3>Intended look, not a yield</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "var(--card-border)", border: "1px solid var(--card-border)", marginBottom: "1.5rem" }}>
              {PRODUCTS.map((name) => (
                <div key={name} style={{ background: "var(--card-bg)", padding: "1rem 1.2rem", display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                  <span>{name}</span>
                  <ClaimBadge tag="Planned" />
                </div>
              ))}
            </div>
            <p>
              Yearly tonnes, purity, and lead times are not published. They would belong in a signed basis of design, after a lab exists.
            </p>
          </section>
        </div>
        <div>
          <div style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", padding: "2.5rem" }}>
            <h3 style={{ fontSize: "1.6rem", marginBottom: "0.75rem" }}>Ask about the lab phase</h3>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--muted)", lineHeight: 1.7, marginBottom: "1.5rem" }}>
              This is not an offtake offer. There is nothing to contract.
            </p>
            <LeadForm
              interest="Minerals lab"
              config=""
              source="roborns.com/mineral"
              initialOpen
              label="Send a question →"
            />
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--muted)", marginTop: "1rem" }}>
              <Link href="mailto:minerals@roborns.com" style={{ color: "var(--accent)" }}>minerals@roborns.com</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
