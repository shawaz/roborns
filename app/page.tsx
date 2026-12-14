import Link from "next/link";
import { HeatExchanger } from "@/components/collage/HeatExchanger";
import { PaperFigure } from "@/components/collage/PaperFigure";
import { Torn } from "@/components/collage/Torn";
import { LeadForm } from "@/components/LeadForm";
import { ENQUIRY_EMAIL } from "@/lib/company";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Roborns — a coastal concept",
  description:
    "An early-stage concept for a coastal AI data centre. Seawater is drawn in, heat is kept, and the plan is designed for zero liquid discharge. Nothing is built.",
  path: "/",
  image: "/art/coast-960.webp",
});

const FIGURE = "(max-width: 800px) 92vw, 46vw";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="rise">
          <p className="kicker">01 · Heat</p>
          <h1>Every AI chip makes <em>heat.</em></h1>
          <p className="lede">
            Most of that heat is thrown away. Roborns starts from a different question: what if the heat were the point?
          </p>
          <svg className="scribble drift" width="72" height="48" viewBox="0 0 72 48" aria-hidden="true">
            <path d="M6 12c16 2 28 10 36 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M34 26l12 10 2-14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="stack">
          <PaperFigure
            name="chip"
            alt="Paper collage of a processor with a warm centre"
            sizes={FIGURE}
            priority
          />
          <PaperFigure
            name="racks"
            alt="Paper collage of a small hall of server racks shedding heat"
            sizes={FIGURE}
          />
        </div>
      </section>

      <Torn />

      <section className="beat beat--flip">
        <div className="rise">
          <p className="kicker">02 · Coast</p>
          <h2>What if the heat were the <em>starting point?</em></h2>
          <p className="lede">On the coast, instead of thrown away inland.</p>
        </div>
        <PaperFigure
          name="map"
          alt="Paper collage of a cream map with a dotted path toward the coast"
          sizes={FIGURE}
        />
      </section>

      <section className="beat">
        <div className="rise">
          <p className="kicker">03 · Roborns</p>
          <h2>An early-stage <em>concept.</em></h2>
          <p className="lede">
            Roborns is a concept for a coastal AI data centre. The company is pre-revenue. No hall is operating, and nothing on this site is a photograph of a plant.
          </p>
        </div>
        <PaperFigure
          name="coast"
          alt="Paper collage of a coastal campus among trees, with no pipe to the sea"
          sizes={FIGURE}
          note="The campus, as a drawing. No pipe to the sea."
        />
      </section>

      <div className="chapter" id="how-it-works">
        <p className="kicker">How it works</p>
        <h2>Seawater is drawn in. <em>Nothing goes back.</em></h2>
      </div>

      <section className="beat beat--flip">
        <div className="rise">
          <p className="kicker">04 · Intake</p>
          <h2>One pipe, <em>inward.</em></h2>
          <p className="lede">
            Seawater is drawn in at the coast. It is intake only. Nothing is sent back to the sea. The plot and the intake are not permitted or built.
          </p>
        </div>
        <PaperFigure
          name="intake"
          alt="Paper collage of a single seawater intake, with a screen in the water, drawing seawater toward the campus"
          sizes={FIGURE}
          sticker="Seawater in"
          note="Intake only. The screen sits in the water so seawater can be drawn in."
        />
      </section>

      <section className="beat">
        <div className="rise">
          <p className="kicker">05 · Tanks</p>
          <h2>Racks in a fluid that <em>does not conduct.</em></h2>
          <p className="lede">
            GPU racks would sit in tanks of non-conductive dielectric fluid. The fluid takes their heat directly. Customers would bring the GPUs. Roborns would provide space, power, and cooling.
          </p>
        </div>
        <PaperFigure
          name="tanks"
          alt="Paper collage cutaway of three tanks holding server racks in dielectric fluid"
          sizes={FIGURE}
          sticker="Dielectric fluid"
        />
      </section>

      <section className="beat beat--feature">
        <div className="rise">
          <p className="kicker">06 · Exchanger</p>
          <h2>Heat crosses. The fluids <em>never mix.</em></h2>
          <p className="lede">
            A titanium heat exchanger. Dielectric fluid and seawater flow in separate, opposite channels. Heat crosses the thin plates. The two fluids never mix.
          </p>
        </div>
        <HeatExchanger />
      </section>

      <section className="beat">
        <div className="rise">
          <p className="kicker">07 · Fresh water</p>
          <h2>Warmed seawater can become <em>fresh water.</em></h2>
          <p className="lede">
            The warmed seawater would feed low-temperature distillation. That step is later in the plan. It is not a water business you can buy from today.
          </p>
        </div>
        <PaperFigure
          name="distill"
          alt="Paper collage of a distillation column with fresh water condensing"
          sizes={FIGURE}
          sticker="Toward fresh water"
        />
      </section>

      <section className="beat beat--flip">
        <div className="rise">
          <p className="kicker">08 · The catch</p>
          <h2>Distillation wants <em>hotter heat.</em></h2>
          <p className="lede">
            Distillation needs hotter heat than coolant usually gives. The design bridges that gap with a heat pump. That is a design choice, not a measured result from a plant.
          </p>
        </div>
        <PaperFigure
          name="thermo"
          alt="Paper collage of a thermometer beside a plate heat exchanger"
          sizes={FIGURE}
          note="The heat pump is how the design would lift the temperature. No performance figure is stated."
        />
      </section>

      <section className="beat">
        <div className="rise">
          <p className="kicker">09 · Salt</p>
          <h2>Designed for zero liquid <em>discharge.</em></h2>
          <p className="lede">
            The plan is designed for zero liquid discharge. Brine would be crystallised, starting with salt, so no water goes back to the sea. That is a design goal, not a result from a plant.
          </p>
        </div>
        <PaperFigure
          name="brine"
          alt="Paper collage of brine drying into salt crystals on pans"
          sizes={FIGURE}
          sticker="Salt, kept on site"
          note="Crystals stay on site. Nothing in this drawing goes back to the sea."
        />
      </section>

      <section className="beat beat--solo">
        <div>
          <p className="kicker">10 · The business</p>
          <h2>Colocation <em>first.</em></h2>
          <p className="lede">
            The offer, when a hall exists, is space, power, and cooling for AI teams. You would bring the GPUs. It is planned from 2 MW, growing toward 10 MW. There is no public price. Water and minerals are how the site would give back, after the hall. They are not for sale today.
          </p>
          <div className="actions">
            <Link className="btn" href="/compute">Colocation</Link>
            <Link className="btn-ghost" href="/water">Water, later</Link>
            <Link className="btn-ghost" href="/mineral">Minerals, later</Link>
            <Link className="btn-ghost" href="/roadmap">Roadmap</Link>
          </div>
        </div>
      </section>

      <section className="beat beat--solo">
        <div>
          <p className="kicker">11 · Today</p>
          <h2>Nothing is <em>built</em> yet.</h2>
          <p className="lede">
            Roborns is a concept. Write to <a href={`mailto:${ENQUIRY_EMAIL}`}>{ENQUIRY_EMAIL}</a>.
          </p>
        </div>
      </section>

      <Torn />

      <section className="sheet" id="enquire">
        <div className="split">
          <div>
            <p className="kicker">Enquire</p>
            <h2>Ask about <em>colocation.</em></h2>
            <p className="lede">
              We are pre-revenue. There is no operating hall, no customer, and no public price. The form opens an email. It does not store your message on this site.
            </p>
          </div>
          <div className="card">
            <LeadForm
              interest="Compute colocation"
              interests={["Compute colocation", "Water pilot", "Minerals lab", "General enquiry"]}
              source="roborns.com/"
              label="Enquiry"
            />
          </div>
        </div>
      </section>
    </>
  );
}
