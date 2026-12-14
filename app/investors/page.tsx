import { PageIntro } from "@/components/collage/PageIntro";
import { ENQUIRY_EMAIL } from "@/lib/company";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Investors — Roborns",
  description: "Investor materials are available only under an NDA. This page is not an offer of securities and states no return.",
  path: "/investors",
});

export default function InvestorsPage() {
  return (
    <article className="sheet">
      <PageIntro
        kicker="Investors"
        title={<>Under an <em>NDA.</em></>}
        lede={`Investor materials are available only under a non-disclosure agreement. Email ${ENQUIRY_EMAIL}. Nothing on this website is an offer or solicitation of securities. No return, valuation, ticket, or instrument is stated here.`}
      />
      <p>
        <a className="btn" href={`mailto:${ENQUIRY_EMAIL}?subject=NDA%20request%20for%20Roborns%20investor%20materials`}>
          Email {ENQUIRY_EMAIL}
        </a>
      </p>
      <p className="prose">
        This address is for eligible investors asking for materials. It is not a public subscription and it does not take payment.
      </p>
    </article>
  );
}
