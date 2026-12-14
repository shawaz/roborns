import Link from "next/link";
import { CONTACTS } from "@/lib/contacts";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Help — Roborns",
  description: "What Roborns is planning to offer, where the site is, and how investor materials are requested under an NDA.",
  path: "/help",
});

const FAQS = [
  {
    q: "What can I buy today?",
    a: "Nothing. Roborns is pre-revenue. There is no operating hall, no water for sale, and no mineral product.",
  },
  {
    q: "What is the commercial plan?",
    a: "Colocation leads: space, power, and cooling, priced later in rupees per kilowatt per month, on request. You would bring the GPUs. GPU rental is only on request, through a partner, and no partner is named. Water (LT-MED) and a minerals lab come after the compute phases. They are not open for orders.",
  },
  {
    q: "Is there a price calculator?",
    a: "No. Pages do not estimate a monthly bill, a GPU-hour, or a tonne.",
  },
  {
    q: "Where is the facility?",
    a: "There is no operating facility. The exact plot, if one is chosen, stays under NDA. The state and district are not published yet.",
  },
  {
    q: "Can I visit a site?",
    a: "There is no site open to visitors. Write via the contact page if you want to be told when a visit is possible.",
  },
  {
    q: "How do I invest?",
    a: "Investor materials are available only under an NDA. Email roborns@codelude.com. Nothing on this website is an offer of securities, and no return is stated or implied.",
  },
];

export default function HelpPage() {
  return (
    <div className="page" style={{ minHeight: "100vh" }}>
      <section className="contact-hero">
        <div className="hero-tag">Help</div>
        <h1>The short <em>version.</em></h1>
        <p className="contact-hero-body">
          If another page sounds more certain than this one, treat this page as the correction.
        </p>
      </section>
      <div className="help-layout" style={{ padding: "4rem", display: "grid", gridTemplateColumns: "1fr 320px", gap: "4rem", alignItems: "start" }}>
        <div>
          {FAQS.map((item) => (
            <article key={item.q} style={{ borderTop: "1px solid var(--card-border)", padding: "1.5rem 0" }}>
              <h2 style={{ fontSize: "1.6rem" }}>{item.q}</h2>
              <p className="prose">{item.a}</p>
            </article>
          ))}
          <Link href="/contact" className="btn-primary">Contact</Link>
        </div>
        <aside>
          <div className="section-label">Email</div>
          {CONTACTS.map((ch) => (
            <div key={ch.email} className="channel-row">
              <span className="channel-name">{ch.label}</span>
              <Link className="channel-val" href={`mailto:${ch.email}`}>{ch.email}</Link>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
