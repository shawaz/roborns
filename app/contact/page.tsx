import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";
import { pageMeta } from "@/lib/metadata";
import { EMAIL, NO_OFFER } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact",
  description:
    "Contact Roborns at shawaz@roborns.com. The form reports a real success or error, and falls back to email when storage is not configured.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="wrap contact-grid">
      <div>
        <header className="page-hero" style={{ paddingTop: "3.25rem" }}>
          <p className="eyebrow">Contact</p>
          <h1>Write to the founder.</h1>
          <p className="lede">
            Enquiries about the concept, a coastal site, careers, press, or a deck under NDA come to one address: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
          </p>
        </header>
        <Suspense fallback={<p className="lede">Loading the form…</p>}>
          <ContactForm />
        </Suspense>
      </div>
      <aside className="stack" style={{ paddingTop: "3.25rem" }}>
        <div className="note">
          <p>
            The form saves a message only when server storage is configured. If it is not, you will see an error and a mailto link — not a false confirmation.
          </p>
        </div>
        <p className="prose">{NO_OFFER}</p>
        <p className="prose">Nothing is in production, so a message is not an order for compute, water, or minerals.</p>
      </aside>
    </div>
  );
}
