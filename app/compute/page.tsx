import { PaperFigure } from "@/components/collage/PaperFigure";
import { PageIntro } from "@/components/collage/PageIntro";
import { LeadForm } from "@/components/LeadForm";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Colocation — Roborns",
  description: "Planned colocation: rack and cage space, power, liquid cooling, and connectivity. Pricing on request. No operating hall.",
  path: "/compute",
  image: "/art/racks-960.webp",
});

export default function ComputePage() {
  return (
    <article className="sheet">
      <PageIntro
        kicker="Compute"
        title={<>Colocation. <em>Not a rental desk.</em></>}
        lede="The offer Roborns intends to lead with is colocation: rack and cage space, power, liquid cooling, and connectivity. Contracts would run from a reserved cluster up to a whole hall. You would bring the GPUs. The price would be in rupees per kilowatt per month. It is not published, and there is no calculator, because there is no hall today."
      />
      <div className="split">
        <div className="stack">
          <PaperFigure
            name="racks"
            alt="Paper collage of a small hall of server racks"
            sizes="(max-width: 800px) 92vw, 58vw"
          />
          <section className="prose">
            <h2>What this page will not tell you</h2>
            <p>
              It will not quote a rate, a power-usage figure, a heat-recovery percentage, or a certification. Those numbers are not backed, so they are not on the site.
            </p>
            <p>
              Seawater for cooling would be drawn in and kept for the later water step. Nothing is sent back to the sea. The plan is designed for zero liquid discharge. That is a design goal.
            </p>
            <p>Patents, if mentioned at all, are in preparation. None are granted on this page.</p>
          </section>
          <dl className="meta-list">
            <div className="meta">
              <dt className="meta-key">In the plan</dt>
              <dd className="meta-val">Space, power, cooling, connectivity</dd>
            </div>
            <div className="meta">
              <dt className="meta-key">Price</dt>
              <dd className="meta-val">On request, when a hall exists</dd>
            </div>
            <div className="meta">
              <dt className="meta-key">GPU access</dt>
              <dd className="meta-val">On request, through a partner. No partner is named.</dd>
            </div>
            <div className="meta">
              <dt className="meta-key">Status</dt>
              <dd className="meta-val">Planned. Not operating.</dd>
            </div>
          </dl>
        </div>
        <div className="card">
          <h2>Write to us</h2>
          <p className="note">The form opens an email. It does not size a cluster or price an hour.</p>
          <LeadForm
            interest="Compute colocation"
            interests={["Compute colocation", "GPUs through a partner"]}
            source="roborns.com/compute"
            label="Enquiry"
          />
        </div>
      </div>
    </article>
  );
}
