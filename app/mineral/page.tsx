import Link from "next/link";
import { Figure } from "@/components/Figure";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Minerals",
  description:
    "Roborns brine handling is in development, starting with salt. Zero liquid discharge is not claimed, and no minerals are in production.",
  path: "/mineral",
});

export default function MineralPage() {
  return (
    <article className="wrap" style={{ paddingBottom: "4rem" }}>
      <header className="page-hero">
        <p className="eyebrow">Minerals</p>
        <h1>Brine is a problem to design for, not a catalogue.</h1>
        <p className="lede">
          Desalination leaves a concentrate. The design aims to manage that brine, starting with salt (NaCl), so less of it returns to the sea. That is an environmental aim. It is not a product line, and it is not in production.
        </p>
      </header>
      <div className="split">
        <div className="prose">
          <p>
            Other salts may be studied later. Nothing on this site is a supply offer, a purity guarantee, a price, or a claim of zero liquid discharge.
          </p>
          <p>
            <Link href="/contact?topic=minerals">Ask about brine handling</Link>
          </p>
        </div>
        <Figure src="/images/minerals.webp" alt="Crystalline salt, used as an illustration of the mineral the design starts with." />
      </div>
    </article>
  );
}
