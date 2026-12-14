import Link from "next/link";
import { Figure } from "@/components/Figure";
import { pageMeta } from "@/lib/metadata";
import { COOLANT, COOLING, HEAT_REUSE, PUE_TARGET, SCALE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Compute",
  description:
    "Roborns compute is in design: advanced liquid cooling, a pilot of about 2 MW, and a target PUE of about 1.15. Colocation is not available yet.",
  path: "/server",
});

export default function ServerPage() {
  return (
    <article className="wrap" style={{ paddingBottom: "4rem" }}>
      <header className="page-hero">
        <p className="eyebrow">Compute</p>
        <h1>Cooling for a pilot that does not exist yet.</h1>
        <p className="lede">
          The hall is designed around {COOLING}. Scale is {SCALE}. Colocation, rack rental, and GPU supply are not offered, because nothing is in production.
        </p>
      </header>
      <div className="split">
        <div className="prose">
          <p>
            Conventional halls spend a large share of their power on chillers. The Roborns design tries to avoid that by moving heat in a {COOLANT}, then using the heat rather than dumping it. {HEAT_REUSE}
          </p>
          <p>
            Efficiency is a {PUE_TARGET}. That number is a design target, not a measured result from an operating hall.
          </p>
          <p>
            Pricing is not published. When there is a facility, commercial terms would exist only in a signed agreement.
          </p>
          <p>
            <Link href="/contact?topic=compute">Ask about compute</Link>
          </p>
        </div>
        <Figure src="/images/compute.webp" alt="Close view of electronic circuitry, used as an illustration of compute hardware." />
      </div>
    </article>
  );
}
