import Link from "next/link";
import { COOLING, HEAT_REUSE, PUE_TARGET, SCALE } from "@/lib/site";

const FACTS = [
  ["Stage", "Design, feasibility and site study"],
  ["Pilot", SCALE],
  ["Cooling", "Direct-to-chip; immersion under evaluation"],
  ["Efficiency", `${PUE_TARGET} (a design target)`],
  ["Water", "LT-MED, with RO as a possible add-on"],
  ["Status", "Not in production"],
];

const LOOPS = [
  {
    href: "/server",
    index: "01",
    title: "Compute",
    text: `A coastal AI data centre designed around ${COOLING}. The pilot is ${SCALE}. Colocation is not on offer yet.`,
  },
  {
    href: "/water",
    index: "02",
    title: "Water",
    text: "Waste heat is designed to drive thermal desalination for the coast. Volumes are not set, and the plant is not described as zero-carbon or net-zero.",
  },
  {
    href: "/mineral",
    index: "03",
    title: "Minerals",
    text: "Brine handling is in development, starting with salt. It is an environmental aim of the design, not a product line in production.",
  },
];

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <p className="eyebrow">Coastal AI infrastructure · India</p>
          <h1>
            Put compute heat <em>to work</em> on the coast.
          </h1>
          <p className="lede" style={{ marginTop: "1.25rem" }}>
            Roborns is a seawater-cooled AI data centre in development. It uses {COOLING}. {HEAT_REUSE}
          </p>
          <div className="hero-actions">
            <Link className="btn" href="/technology">
              How it works
            </Link>
            <Link className="btn btn-ghost" href="/contact">
              Contact
            </Link>
          </div>
        </div>
        <dl className="hero-aside">
          {FACTS.map(([term, detail]) => (
            <div className="fact" key={term}>
              <dt>{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>The problem, and the approach.</h2>
            <p className="lede">
              AI compute turns electricity into heat, and rejecting that heat usually takes more power and water. Many coasts are short of fresh water. Roborns is a concept for one facility that treats the heat as an input to desalination.
            </p>
          </div>
          <div className="cards">
            {LOOPS.map((loop) => (
              <Link className="card" href={loop.href} key={loop.href}>
                <span className="index">{loop.index}</span>
                <h3>{loop.title}</h3>
                <p>{loop.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Designed as one loop.</h2>
            <p className="lede">
              The temperature of the coolant is not fixed. Public pages say warm water, or a high-temperature coolant, and stop there.
            </p>
          </div>
          <ol className="steps">
            <li>
              <span className="num">01</span>
              <h3>Seawater intake</h3>
              <p>Seawater would be drawn at a coastal site. No site has been contracted.</p>
            </li>
            <li>
              <span className="num">02</span>
              <h3>Compute cooling</h3>
              <p>{COOLING[0].toUpperCase()}{COOLING.slice(1)}.</p>
            </li>
            <li>
              <span className="num">03</span>
              <h3>Warm-water loop</h3>
              <p>Heat leaves the hall in a {`warm-water, high-temperature coolant`} and is designed to feed desalination.</p>
            </li>
            <li>
              <span className="num">04</span>
              <h3>Thermal desalination</h3>
              <p>{HEAT_REUSE}</p>
            </li>
            <li>
              <span className="num">05</span>
              <h3>Brine</h3>
              <p>Recovery work starts with salt. Zero liquid discharge is not claimed.</p>
            </li>
          </ol>
          <p style={{ marginTop: "1.5rem" }}>
            <Link href="/roadmap">Read the phases</Link>
          </p>
        </div>
      </section>
    </>
  );
}
