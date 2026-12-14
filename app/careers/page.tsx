import Link from "next/link";
import { PageIntro } from "@/components/collage/PageIntro";
import { ENQUIRY_EMAIL } from "@/lib/company";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Careers — Roborns",
  description: "Early roles at Roborns in thermal systems, data centre infrastructure, brine analysis, commercial development, and environmental compliance.",
  path: "/careers",
});

const OPENINGS = [
  {
    title: "Thermal Systems Engineer",
    dept: "Engineering",
    location: "India — no operating site yet",
    type: "Full-time",
    desc: "Help design a future waste-heat loop for low-temperature distillation. The plant is not built. Thermodynamic modelling and heat-exchanger design matter.",
  },
  {
    title: "Data Centre Infrastructure Specialist",
    dept: "Infrastructure",
    location: "India — no operating site yet",
    type: "Full-time",
    desc: "Help specify immersion cooling and power distribution for a hall that is still a plan, not an operating hall.",
  },
  {
    title: "Hydrogeologist / Brine Analyst",
    dept: "Minerals",
    location: "India — no operating site yet",
    type: "Full-time",
    desc: "Prepare the analytical work a later minerals lab would need: sodium chloride, magnesium hydroxide, potassium chloride, and bromine. There is no lab yet.",
  },
  {
    title: "Business Development Manager",
    dept: "Commercial",
    location: "Remote / Hybrid",
    type: "Full-time",
    desc: "Hold conversations about future colocation. Water and minerals are later phases, not contracts to close now.",
  },
  {
    title: "Environmental Compliance Officer",
    dept: "Operations",
    location: "India — no operating site yet",
    type: "Full-time",
    desc: "Prepare coastal permitting and impact work for a project that does not yet have a published site.",
  },
];

const VALUES = [
  { title: "Colocation first", desc: "The business to design is space, power, and cooling. Other loops come later, and only if the hall exists." },
  { title: "Coast, carefully", desc: "A coastal site has to earn its permits. Nothing is described here as already built." },
  { title: "Say what is known", desc: "Unmeasured numbers stay off the website. A plan is labelled as a plan." },
  { title: "Pre-revenue", desc: "The company is raising nothing on this page and operating nothing on this page." },
];

export default function CareerPage() {
  return (
    <article className="sheet">
      <PageIntro
        kicker="Careers"
        title={<>Early <em>roles.</em></>}
        lede="Roborns is pre-revenue and has no operating hall. These roles are for people who want to help design that plan, not run a plant that already exists."
      />
      <div className="tiles">
        {VALUES.map((value) => (
          <section key={value.title} className="card">
            <h2>{value.title}</h2>
            <p className="note">{value.desc}</p>
          </section>
        ))}
      </div>
      <h2>Open positions</h2>
      <div className="job-list">
        {OPENINGS.map((job) => (
          <article key={job.title} className="job">
            <h3>{job.title}</h3>
            <p className="note">{job.dept} · {job.location} · {job.type}</p>
            <p className="note">{job.desc}</p>
            <p>
              <a className="btn-ghost" href={`mailto:${ENQUIRY_EMAIL}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}>
                Apply
              </a>
            </p>
          </article>
        ))}
      </div>
      <section className="card" style={{ marginTop: "1.2rem" }}>
        <h2>Don&apos;t see your role?</h2>
        <p className="note">
          Send a note about what you want to help solve, or email{" "}
          <a href={`mailto:${ENQUIRY_EMAIL}`}>{ENQUIRY_EMAIL}</a>.
        </p>
        <Link href="/contact" className="btn">Get in touch</Link>
      </section>
    </article>
  );
}
