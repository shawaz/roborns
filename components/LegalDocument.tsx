import Link from "next/link";
import { LEGAL_CIN, LEGAL_NAME, LEGAL_OFFICE } from "@/lib/company";
import { LEGAL_SECTIONS, LEGAL_UPDATED, type LegalSection } from "@/lib/legal";

const EMAIL = /([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi;

function LinkedText({ text }: { text: string }) {
  const parts = text.split(EMAIL);
  return (
    <>
      {parts.map((part, index) =>
        part.includes("@") ? (
          <Link key={index} href={`mailto:${part}`}>
            {part}
          </Link>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

export function LegalIdentity() {
  return (
    <div className="legal-block">
      <p>{LEGAL_NAME}</p>
      <p className="note">CIN {LEGAL_CIN}</p>
      <p className="note">Registered office: {LEGAL_OFFICE}</p>
    </div>
  );
}

export function LegalSections({ ids }: { ids?: string[] }) {
  const sections = ids
    ? LEGAL_SECTIONS.filter((section) => ids.includes(section.id))
    : LEGAL_SECTIONS;

  return (
    <>
      {sections.map((section) => (
        <Section key={section.id} section={section} />
      ))}
    </>
  );
}

function Section({ section }: { section: LegalSection }) {
  return (
    <section className="legal-block" id={section.id}>
      <h2>{section.title}</h2>
      {section.paragraphs.map((paragraph) => (
        <p className="prose" key={paragraph}>
          <LinkedText text={paragraph} />
        </p>
      ))}
    </section>
  );
}

export function LegalUpdatedLine() {
  return (
    <p className="updated">Last updated {LEGAL_UPDATED} · {LEGAL_NAME}</p>
  );
}
