import { pageMeta } from "@/lib/metadata";
import { SCALE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Roadmap",
  description:
    "Roborns phases without dates or capital figures: design and site study, a pilot of about 2 MW, then scale-up only after the pilot is understood.",
  path: "/roadmap",
});

export default function RoadmapPage() {
  return (
    <article className="wrap" style={{ paddingBottom: "4rem" }}>
      <header className="page-hero">
        <p className="eyebrow">Roadmap</p>
        <h1>Phases, without dates or money.</h1>
        <p className="lede">
          No timeline on this page is a commitment. No round size is stated. The sequence is the work itself.
        </p>
      </header>
      <div className="phases">
        <section className="phase">
          <header>
            <h2 style={{ fontSize: "1.8rem" }}>Phase Zero</h2>
            <p>Current</p>
          </header>
          <div className="body">
            <p>Design, feasibility, and site study.</p>
            <p>
              Choose a cooling arrangement within the range already described, test whether warm-water heat can drive LT-MED at a coastal site in India, and learn what brine handling would actually require. A site has not been secured.
            </p>
          </div>
        </section>
        <section className="phase">
          <header>
            <h2 style={{ fontSize: "1.8rem" }}>Pilot</h2>
            <p>Not scheduled</p>
          </header>
          <div className="body">
            <p>{SCALE[0].toUpperCase()}{SCALE.slice(1)}.</p>
            <p>
              The pilot would be the first time the cooling loop and heat reuse are tried together. It is not a promise of freshwater volume, mineral output, or a measured PUE.
            </p>
          </div>
        </section>
        <section className="phase">
          <header>
            <h2 style={{ fontSize: "1.8rem" }}>Scale-up</h2>
            <p>After the pilot</p>
          </header>
          <div className="body">
            <p>Further phases only if the pilot shows the design is worth building again.</p>
            <p>Later capacity is not quoted. No megawatt figure beyond the pilot is a commitment.</p>
          </div>
        </section>
      </div>
    </article>
  );
}
