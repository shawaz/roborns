import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Investors — Roborns",
  description: "Investor materials are available only under an NDA. This page is not an offer of securities and states no return.",
  path: "/investors",
});

export default function InvestorsPage() {
  return (
    <div className="page" style={{ minHeight: "100vh" }}>
      <section className="contact-hero">
        <div className="hero-tag">Investors</div>
        <h1>Under an <em>NDA.</em></h1>
        <p className="contact-hero-body">
          Investor materials are available only under a non-disclosure agreement. Email roborns@codelude.com. Nothing on this website is an offer or solicitation of securities. No return, valuation, ticket, or instrument is stated here.
        </p>
        <p>
          <a className="btn-primary" href="mailto:roborns@codelude.com?subject=NDA%20request%20for%20Roborns%20investor%20materials">
            Email roborns@codelude.com
          </a>
        </p>
      </section>
      <div className="page-narrow prose">
        <p>
          This address is for eligible investors asking for materials. It is not a public subscription and it does not take payment.
        </p>
        <p className="todo-note">TODO: the NDA and any eligibility check, before a document is sent. Directors are not listed yet.</p>
      </div>
    </div>
  );
}
