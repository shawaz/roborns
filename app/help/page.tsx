import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { COOLING, EMAIL, HEAT_REUSE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Help",
  description:
    "Roborns is a concept. Nothing is in production, no site has been secured, and the only contact address is shawaz@roborns.com.",
  path: "/help",
});

const FAQS = [
  {
    q: "Is anything in production?",
    a: "No. Nothing is in production. There is no operating data centre, desalination plant, or mineral line, and you cannot buy compute, water, or minerals from this website.",
  },
  {
    q: "Where is the facility?",
    a: "A coastal site in India is being studied. Early conversations with landowners are not a secured site. Visits are not possible yet, because there is no facility to visit.",
  },
  {
    q: "How would the servers be cooled?",
    a: `With ${COOLING}. Heat would leave the hall in warm water — a high-temperature coolant. A specific temperature is not stated, because the cooling design is not finished.`,
  },
  {
    q: "How would that heat be used?",
    a: HEAT_REUSE + " Desalination energy is not claimed to be zero, and the project is not described as zero-carbon or net-zero.",
  },
  {
    q: "What minerals would be recovered?",
    a: "Brine handling is in development and starts with salt (NaCl). Nothing is produced. Other salts may be studied. Zero liquid discharge is not claimed.",
  },
  {
    q: "Can I sign a contract?",
    a: "No offtake or colocation contract is offered. Any future terms would exist only in a document both sides sign. Minimum terms are not published because there is no service.",
  },
  {
    q: "How do I reach you?",
    a: `Use the contact page or email ${EMAIL}. That is the only address this site publishes.`,
  },
];

export default function HelpPage() {
  return (
    <article className="wrap" style={{ paddingBottom: "4rem" }}>
      <header className="page-hero">
        <p className="eyebrow">Help</p>
        <h1>Nothing is in production yet.</h1>
        <p className="lede">
          These answers describe the project as it is: a concept, with no operating facility.
        </p>
      </header>
      <div className="split">
        <div className="faq">
          {FAQS.map((item) => (
            <article key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
        <aside className="stack">
          <div className="note">
            <p>
              One inbox: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          </div>
          <Link className="btn" href="/contact">
            Send a message
          </Link>
        </aside>
      </div>
    </article>
  );
}
