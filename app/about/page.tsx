import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { COOLING, HEAT_REUSE, IP, LEGAL_ENTITY, SCALE, STAGE } from "@/lib/site";

export const metadata = pageMeta({
  title: "About",
  description:
    "Roborns is a concept-stage venture of Codelude Software Private Limited: a seawater-cooled AI data centre designed to reuse compute heat for desalination.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <article className="wrap" style={{ paddingBottom: "4rem" }}>
      <header className="page-hero">
        <p className="eyebrow">About</p>
        <h1>A coastal data centre, still on the drawing board.</h1>
        <p className="lede">
          Roborns is a venture of {LEGAL_ENTITY}, founded by Shawaz Sharif in India. {STAGE}
        </p>
      </header>

      <div className="stack" style={{ maxWidth: "42rem" }}>
        <section className="prose">
          <h2>Mission</h2>
          <p>
            Design a coastal facility where AI compute is cooled by seawater, and the heat that would otherwise be thrown away is put to work making fresh water.
          </p>
        </section>
        <section className="prose">
          <h2>The problem</h2>
          <p>
            Training and serving AI models produces a great deal of heat. Conventional data centres spend more energy, and often more water, rejecting it. At the same time, freshwater is scarce along many coasts, including in India.
          </p>
        </section>
        <section className="prose">
          <h2>The approach</h2>
          <p>
            The facility is designed around {COOLING}. {HEAT_REUSE} Brine handling is in development, starting with salt, as an environmental aim rather than a product for sale today.
          </p>
          <p>{IP}</p>
        </section>
        <section className="prose">
          <h2>Stage</h2>
          <p>
            The work now is design, feasibility, and site study. The intended first build is {SCALE}. No date and no capital figure are published, because neither is committed. The team is in early discussions with prospective site owners, technology vendors, and potential partners. None of those discussions is a signed site, power, or offtake agreement.
          </p>
          <p>
            <Link href="/roadmap">See the phases</Link> or <Link href="/contact">write to the founder</Link>.
          </p>
        </section>
      </div>
    </article>
  );
}
