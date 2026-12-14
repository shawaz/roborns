import Link from "next/link";
import { EMAIL, NO_OFFER } from "@/lib/site";

export function InvestorGate({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  const href = `mailto:${EMAIL}?subject=${encodeURIComponent("Roborns deck request under NDA")}`;
  return (
    <article className="wrap" style={{ paddingBottom: "4rem" }}>
      <header className="page-hero">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lede">{lede}</p>
      </header>
      <div className="prose">
        <p>
          To request it, email <a href={href}>{EMAIL}</a> with your name, organisation, and the nature of your interest. An NDA is shared before any materials.
        </p>
        <p>
          You can also use the <Link href="/contact?topic=deck">contact form</Link> and choose “Deck request under NDA”.
        </p>
        <p>{NO_OFFER}</p>
        <p>Roborns is at concept stage. Nothing is in production.</p>
      </div>
    </article>
  );
}
