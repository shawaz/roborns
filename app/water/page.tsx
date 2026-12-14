import { PaperFigure } from "@/components/collage/PaperFigure";
import { PageIntro } from "@/components/collage/PageIntro";
import { ClaimBadge } from "@/components/ClaimBadge";
import { LeadForm } from "@/components/LeadForm";

export default function WaterPage() {
  return (
    <article className="sheet">
      <PageIntro
        kicker="Water · phase four"
        title={<>Distillation, <em>after the hall.</em></>}
        lede="The planned water step is low-temperature multi-effect distillation (LT-MED). Warm seawater from the compute equipment, around the temperature immersion cooling already produces, would evaporate under vacuum. It is not steam-driven vapour compression, and it is not running."
      />
      <div className="split">
        <div className="stack">
          <PaperFigure
            name="distill"
            alt="Paper collage of a distillation column with fresh water condensing"
            sizes="(max-width: 800px) 92vw, 58vw"
          />
          <section className="prose">
            <h2>What we will not claim</h2>
            <p>
              There is no water plant, no municipal contract, and no public price in rupees or dollars. Efficiency, daily volume, and carbon savings are engineering work for a signed basis of design. Until that exists, this page does not quote them.
            </p>
            <p>
              Colocation comes first. Water is a later phase, meant to use heat the hall would otherwise throw away. Seawater would be drawn in and kept. The plan is designed for zero liquid discharge: brine would be crystallised rather than sent back to the sea. That is a design goal, not a measured result.
            </p>
          </section>
          <dl className="meta-list">
            <div className="meta">
              <dt className="meta-key">Place in the plan</dt>
              <dd className="meta-val">Phase 4 <ClaimBadge tag="Planned" /></dd>
            </div>
            <div className="meta">
              <dt className="meta-key">For sale today</dt>
              <dd className="meta-val">Nothing</dd>
            </div>
            <div className="meta">
              <dt className="meta-key">Price</dt>
              <dd className="meta-val">Not published</dd>
            </div>
          </dl>
        </div>
        <div className="card">
          <h2>Ask about the plan</h2>
          <p className="note">This is a conversation about a future pilot, not an order form.</p>
          <LeadForm interest="Water pilot" source="roborns.com/water" label="Question" />
        </div>
      </div>
    </article>
  );
}
