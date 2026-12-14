import { PaperFigure } from "@/components/collage/PaperFigure";
import { PageIntro } from "@/components/collage/PageIntro";
import { ClaimBadge } from "@/components/ClaimBadge";
import { LeadForm } from "@/components/LeadForm";

const PRODUCTS = ["Sodium chloride", "Magnesium hydroxide", "Potassium chloride", "Bromine"];

export default function MineralPage() {
  return (
    <article className="sheet">
      <PageIntro
        kicker="Minerals · phase five"
        title={<>A lab, <em>not a catalogue.</em></>}
        lede="After a water pilot, the plan is a small chemical lab to look at salts in the brine. The intended set is sodium chloride, magnesium hydroxide, potassium chloride, and bromine. There is no production, no price per tonne, and no delivery window."
      />
      <div className="split">
        <div className="stack">
          <PaperFigure
            name="brine"
            alt="Paper collage of brine drying into salt crystals on pans"
            sizes="(max-width: 800px) 92vw, 58vw"
            sticker="Kept on site"
            note="The plan is designed for zero liquid discharge. Crystals stay on site."
          />
          <section>
            <h2>Intended look, not a yield</h2>
            <ul className="meta-list">
              {PRODUCTS.map((name) => (
                <li key={name} className="meta">
                  <span>{name}</span> <ClaimBadge tag="Planned" />
                </li>
              ))}
            </ul>
            <p className="prose">
              Yearly tonnes, purity, and lead times are not published. They would belong in a signed basis of design, after a lab exists. The plan is designed for zero liquid discharge. Nothing is sent back to the sea. That is a design goal.
            </p>
          </section>
          <div className="meta">
            <span className="meta-key">Place in the plan</span>
            <span className="meta-val">Phase 5 <ClaimBadge tag="Planned" /></span>
            <span className="meta-key" style={{ marginTop: "0.8rem" }}>For sale today</span>
            <span className="meta-val">Nothing</span>
          </div>
        </div>
        <div className="card">
          <h2>Ask about the lab phase</h2>
          <p className="note">This is not an offtake offer. There is nothing to contract.</p>
          <LeadForm interest="Minerals lab" source="roborns.com/mineral" label="Question" />
        </div>
      </div>
    </article>
  );
}
