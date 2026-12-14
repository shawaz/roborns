import Link from "next/link";
import { Figure } from "@/components/Figure";
import { pageMeta } from "@/lib/metadata";
import { COOLANT, HEAT_REUSE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Water",
  description:
    "Roborns is designed to reuse warm-water compute heat in thermal desalination (LT-MED). Membrane RO is a possible add-on. The plant is not zero-carbon or net-zero.",
  path: "/water",
});

export default function WaterPage() {
  return (
    <article className="wrap" style={{ paddingBottom: "4rem" }}>
      <header className="page-hero">
        <p className="eyebrow">Water</p>
        <h1>Desalination driven by heat the hall already has.</h1>
        <p className="lede">
          {HEAT_REUSE} The heat arrives as a {COOLANT}. No coolant temperature is stated, because it is not fixed.
        </p>
      </header>
      <div className="split">
        <div className="prose">
          <p>
            Fresh water is part of why a coastal site is worth studying: it is a way for the facility to be useful to the place it sits. Output is not quoted. Daily litres, contract terms, and prices are not published, and no offtake is for sale.
          </p>
          <p>
            Carbon performance has not been measured. The project is not described as zero-carbon or net-zero.
          </p>
          <p>
            <Link href="/contact?topic=water">Ask about water</Link>
          </p>
        </div>
        <Figure src="/images/water.webp" alt="Water moving over a surface, used as an illustration of freshwater, not a Roborns plant." />
      </div>
    </article>
  );
}
