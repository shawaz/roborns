import Link from "next/link";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Careers — Roborns",
  description: "Open roles at Roborns in thermal systems, data centre infrastructure, brine analysis, commercial development, and environmental compliance.",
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
    desc: "Help specify immersion cooling and power distribution for a hall that is still a plan, not a live facility.",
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
  { icon: "01", title: "Colocation first", desc: "The business to design is space, power, and cooling. Other loops come later, and only if the hall exists." },
  { icon: "02", title: "Coast, carefully", desc: "A coastal site has to earn its permits. Nothing is described here as already built." },
  { icon: "03", title: "Say what is known", desc: "Unmeasured numbers stay off the website. A plan is labelled as a plan." },
  { icon: "04", title: "Pre-revenue", desc: "The company is raising nothing on this page and operating nothing on this page." },
];

export default function CareerPage() {
  return (
    <div className="page" style={{ minHeight: "100vh" }}>
      <section className="contact-hero">
        <div className="hero-tag" style={{ color: "var(--accent)", marginBottom: "1rem" }}>Careers</div>
        <h1>Early <em>roles.</em></h1>
        <p className="contact-hero-body">
          Roborns is pre-revenue and has no operating hall. These roles are for people who want to help design that plan, not run a plant that already exists.
        </p>
      </section>

      <div style={{ padding: "4rem" }}>
        <div className="section-label">Company Values</div>
        <div className="pillars-grid" style={{ marginBottom: "5rem" }}>
          {VALUES.map((v) => (
            <div key={v.title} className="pillar">
              <div className="pillar-icon">{v.icon}</div>
              <div className="pillar-title">{v.title}</div>
              <p className="pillar-desc">{v.desc}</p>
            </div>
          ))}
        </div>

        <div className="section-label">Open Positions</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "var(--card-border)", border: "1px solid var(--card-border)" }}>
          {OPENINGS.map((job) => (
            <div key={job.title} className="job-row">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "1rem", marginBottom: "0.75rem" }}>
                <div>
                  <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.3rem" }}>{job.title}</h3>
                  <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--accent)", letterSpacing: "0.1em" }}>{job.dept}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--muted)", letterSpacing: "0.1em" }}>{job.location}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.6rem", color: "var(--muted)", letterSpacing: "0.1em" }}>{job.type}</span>
                  </div>
                </div>
                <Link href={`mailto:careers@roborns.com?subject=${encodeURIComponent(`Application: ${job.title}`)}`} className="btn-outline" style={{ fontSize: "0.62rem", padding: "0.5rem 1.2rem" }}>
                  Apply →
                </Link>
              </div>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--muted)", lineHeight: 1.8, fontWeight: 300, maxWidth: "640px" }}>{job.desc}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: "3rem", background: "var(--card-bg)", border: "1px solid var(--card-border)", padding: "2.5rem" }}>
          <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "0.75rem" }}>Don&apos;t see your role?</h3>
          <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--muted)", lineHeight: 1.8, marginBottom: "1.5rem" }}>
            We&apos;re always open to exceptional people. Send us your background and what problem you want to help solve, or email{" "}
            <Link href="mailto:careers@roborns.com" style={{ color: "var(--accent)", textDecoration: "none" }}>careers@roborns.com</Link>.
          </p>
          <Link href="/contact" className="btn-primary">Get in Touch →</Link>
        </div>
      </div>
    </div>
  );
}
