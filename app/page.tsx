import Link from "next/link";
import Image from "next/image";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { PhaseRoadmap } from "@/components/PhaseRoadmap";
import { THESIS } from "@/lib/phases";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Roborns — Coastal AI Infrastructure",
  description: "A pre-revenue plan for a coastal AI data centre: seawater-cooled colocation, then LT-MED using waste heat, then a minerals lab. Nothing here is operating yet.",
  path: "/",
  image: "/images/compute.webp",
});

export default function Home() {
  return (
    <div id="page-home" className="page active">
      <DottedSurface />

      <section className="hero hero-centered">
        <div>
          <div className="hero-tag">Pre-revenue · Coastal AI</div>
          <h1>
            Heat, kept<br />
            <em>on the coast.</em>
          </h1>
          <p className="hero-body">{THESIS}</p>
          <div className="hero-actions">
            <Link href="/compute" className="btn-primary">Colocation</Link>
            <Link href="/how-it-works" className="btn-ghost">How it would work →</Link>
          </div>
        </div>
      </section>

      <section className="home-products" id="offerings">
        <div className="section-label">The plan</div>
        <div className="products-grid">
          <Link href="/compute" className="product-card">
            <div className="product-accent accent-server"></div>
            <div className="card-image-wrap">
              <Image src="/images/compute.webp" alt="Design visualisation of immersion-cooled compute" fill sizes="(max-width: 900px) 100vw, 33vw" />
              <span className="design-caption">Design visualisation</span>
            </div>
            <div className="product-index">01 / COMPUTE</div>
            <div className="product-name">Colocation</div>
            <div className="product-sector">Space, power, cooling</div>
            <p className="product-desc">
              The commercial offer, when a hall exists, is colocation. You would bring the GPUs. Price in ₹ per kW per month, on request. There is no live rental calculator.
            </p>
            <span className="product-arrow">↗</span>
          </Link>
          <Link href="/water" className="product-card">
            <div className="product-accent accent-water"></div>
            <div className="card-image-wrap">
              <Image src="/images/water.webp" alt="Design visualisation of seawater" fill sizes="(max-width: 900px) 100vw, 33vw" />
              <span className="design-caption">Design visualisation</span>
            </div>
            <div className="product-index">02 / WATER</div>
            <div className="product-name">LT-MED, later</div>
            <div className="product-sector">A planned pilot</div>
            <p className="product-desc">
              Low-temperature distillation using waste heat is phase four of the plan. It is not a water business you can buy from today.
            </p>
            <span className="product-arrow">↗</span>
          </Link>
          <Link href="/mineral" className="product-card">
            <div className="product-accent accent-minerals"></div>
            <div className="card-image-wrap">
              <Image src="/images/minerals.webp" alt="Design visualisation of salt crystals" fill sizes="(max-width: 900px) 100vw, 33vw" />
              <span className="design-caption">Design visualisation</span>
            </div>
            <div className="product-index">03 / MINERALS</div>
            <div className="product-name">A lab, later</div>
            <div className="product-sector">After the water pilot</div>
            <p className="product-desc">
              A chemical and minerals lab is phase five. Salt, magnesium hydroxide, potassium chloride, and bromine are the intended look, not a product line.
            </p>
            <span className="product-arrow">↗</span>
          </Link>
        </div>
      </section>

      <section className="home-products" style={{ borderTop: "1px solid var(--card-border)" }}>
        <div className="section-label">Illustrative model</div>
        <div className="how-grid">
          <div className="page-image-wrap" style={{ margin: 0 }}>
            <Image src="/images/compute.webp" alt="Design visualisation of a compute hall" fill sizes="(max-width: 900px) 100vw, 60vw" />
            <span className="design-caption">Design visualisation</span>
          </div>
          <div>
            <h2>A drawing you can <em>turn.</em></h2>
            <p className="prose">
              The model shows seawater, warm return, fresh water, and brine as coloured particles. The numbers are indexes in a toy simulation. They are not readings from a Roborns site.
            </p>
            <Link href="/demo" className="btn-primary">Open the simulation</Link>
          </div>
        </div>
      </section>

      <section id="roadmap" style={{ padding: "5rem 4rem", borderTop: "1px solid var(--card-border)" }}>
        <div className="section-label">Roadmap</div>
        <h2 style={{ maxWidth: "16ch" }}>Six phases. <em>None of them built.</em></h2>
        <PhaseRoadmap />
        <p style={{ marginTop: "1.5rem" }}>
          <Link href="/roadmap" className="btn-ghost">Permit tracker →</Link>
        </p>
      </section>

      <section className="home-cta">
        <div>
          <h2>Ask about <em>colocation.</em></h2>
          <p className="cta-body">
            We are pre-revenue. There is no operating hall, no customer, and no public price. Write if you want to talk about a future colocation enquiry.
          </p>
          <Link href="/contact" className="btn-primary">Enquire</Link>
        </div>
        <div className="meta-row" style={{ minWidth: 260 }}>
          <span className="meta-key">Team</span>
          <span className="meta-val">TODO — names not published</span>
        </div>
      </section>
    </div>
  );
}
