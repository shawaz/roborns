import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { EMAIL, IP, LEGAL_ENTITY, NO_OFFER } from "@/lib/site";

export const metadata = pageMeta({
  title: "Legal",
  description:
    "Website notice for Roborns, a concept-stage venture of Codelude Software Private Limited. No services are currently offered.",
  path: "/legal",
});

export default function LegalPage() {
  return (
    <article className="wrap" style={{ paddingBottom: "4rem" }}>
      <header className="page-hero">
        <p className="eyebrow">Legal</p>
        <h1>A notice, not a service contract.</h1>
        <p className="lede">
          Last updated December 2026. Roborns is a name used by {LEGAL_ENTITY}.
        </p>
      </header>
      <div className="prose">
        <h2>What this website is</h2>
        <p>
          These pages describe a concept-stage venture. No infrastructure service is offered: not colocation, not water, not minerals. Nothing here is a guarantee of availability, uptime, capacity, or supply. Any future service would be set out only in an agreement both sides sign.
        </p>
        <p>{NO_OFFER}</p>
        <h2>Privacy</h2>
        <p>
          If you email us, or if the contact form successfully stores a message, we receive the name, email, organisation, topic, and message you send. We use that to reply. We do not sell personal information. To ask about a message, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. When server storage is not configured, the form does not keep the message; it asks you to email instead.
        </p>
        <h2>Service levels</h2>
        <p>
          Roborns is in early development and does not currently provide services. Service levels, including availability and supply volumes, are not offered on this website.
        </p>
        <h2>Intellectual property</h2>
        <p>
          The Roborns design is developed for {LEGAL_ENTITY}. {IP} This website does not claim that a patent has been filed or granted. A future customer would keep ownership of their own data and workloads; that only matters if a facility later hosts them.
        </p>
        <p>
          Questions: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. See also the <Link href="/help">help page</Link>.
        </p>
      </div>
    </article>
  );
}
