import { PageIntro } from "@/components/collage/PageIntro";
import { LeadForm } from "@/components/LeadForm";
import { ENQUIRY_EMAIL } from "@/lib/company";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Contact — Roborns",
  description: "Write to hello@roborns.com about compute, water, minerals, careers, or press.",
  path: "/contact",
});

const INTERESTS = [
  "General enquiry",
  "Compute colocation",
  "Water pilot",
  "Minerals lab",
  "Careers",
  "Press",
];

export default function ContactPage() {
  return (
    <article className="sheet">
      <PageIntro
        kicker="Contact"
        title={<>Send a <em>message.</em></>}
        lede="Compute, water, minerals, careers, or press. The form opens an email to hello@roborns.com. It does not store your message on this site. We respond to qualified enquiries within 48 hours."
      />
      <div className="split">
        <div className="card">
          <LeadForm
            interest="General enquiry"
            interests={INTERESTS}
            source="roborns.com/contact"
            label="Enquiry"
          />
        </div>
        <div className="card">
          <p className="kicker">Email</p>
          <p>
            <a href={`mailto:${ENQUIRY_EMAIL}`}>{ENQUIRY_EMAIL}</a>
          </p>
          <p className="note">One address for every enquiry. The registered office is in the footer.</p>
        </div>
      </div>
    </article>
  );
}
