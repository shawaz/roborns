import Link from "next/link";
import { pageMeta } from "@/lib/metadata";
import { COOLING, EMAIL } from "@/lib/site";

export const metadata = pageMeta({
  title: "Careers",
  description:
    "Roborns is not hiring into an operating facility. These are disciplines the concept expects to need. Write to shawaz@roborns.com.",
  path: "/career",
});

const AREAS = [
  {
    title: "Thermal systems",
    text: `Heat transfer for a warm-water loop and LT-MED. Cooling is ${COOLING}.`,
  },
  {
    title: "Data centre infrastructure",
    text: "Power, layout, and operations for a hall that is still in design. There is no operating floor to run.",
  },
  {
    title: "Brine chemistry",
    text: "Composition and handling of desalination concentrate, starting with salt. No extraction plant is producing.",
  },
  {
    title: "Commercial development",
    text: "Future conversations with coastal communities and offtakers. No supply contract is on offer today.",
  },
  {
    title: "Environmental permitting",
    text: "Coastal studies and the permissions a future site would need. No site has been secured.",
  },
];

export default function CareerPage() {
  return (
    <article className="wrap" style={{ paddingBottom: "4rem" }}>
      <header className="page-hero">
        <p className="eyebrow">Careers</p>
        <h1>Disciplines the project expects to need.</h1>
        <p className="lede">
          Roborns is not hiring into an operating facility, and it does not claim to be the first of anything. These notes describe the work. They are not open requisitions with a site, a start date, or a salary.
        </p>
      </header>
      <div className="faq">
        {AREAS.map((area) => (
          <article key={area.title}>
            <h3>{area.title}</h3>
            <p>{area.text}</p>
          </article>
        ))}
      </div>
      <p style={{ marginTop: "2rem" }}>
        <Link className="btn" href="/contact?topic=careers">
          Get in touch
        </Link>
      </p>
      <p className="mail-fallback" style={{ marginTop: "0.9rem" }}>
        Or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    </article>
  );
}
