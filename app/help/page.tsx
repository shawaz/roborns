import Link from "next/link";
import { PageIntro } from "@/components/collage/PageIntro";
import { ENQUIRY_EMAIL } from "@/lib/company";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Help — Roborns",
  description: "What Roborns is planning to offer, and how to write to hello@roborns.com.",
  path: "/help",
});

const FAQS = [
  {
    q: "What can I buy today?",
    a: "Nothing. Roborns is pre-revenue. There is no operating hall, no water for sale, and no mineral product.",
  },
  {
    q: "What is the commercial plan?",
    a: "Colocation leads: space, power, and cooling, priced later in rupees per kilowatt per month, on request. You would bring the GPUs. GPU access is only on request, through a partner, and no partner is named. Water and a minerals lab come after the compute phases. They are not open for orders.",
  },
  {
    q: "Does seawater go back to the sea?",
    a: "No. Seawater would be drawn in and kept. The plan is designed for zero liquid discharge: brine would be crystallised, starting with salt. That is a design goal. Nothing is built.",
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
    a: `Investor materials are available only under an NDA. Email ${ENQUIRY_EMAIL}. Nothing on this website is an offer of securities, and no return is stated or implied.`,
  },
];

export default function HelpPage() {
  return (
    <article className="sheet">
      <PageIntro
        kicker="Help"
        title={<>The short <em>version.</em></>}
        lede="If another page sounds more certain than this one, treat this page as the correction."
      />
      <div className="split">
        <div className="faq-list">
          {FAQS.map((item) => (
            <article key={item.q} className="faq">
              <h2>{item.q}</h2>
              <p className="note">{item.a}</p>
            </article>
          ))}
          <p>
            <Link href="/contact" className="btn">Contact</Link>
          </p>
        </div>
        <aside className="card">
          <p className="kicker">Email</p>
          <p>
            <a href={`mailto:${ENQUIRY_EMAIL}`}>{ENQUIRY_EMAIL}</a>
          </p>
        </aside>
      </div>
    </article>
  );
}
