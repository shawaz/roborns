import Link from "next/link";
import { COPYRIGHT, ENQUIRY_EMAIL, LEGAL_CIN, LEGAL_OFFICE } from "@/lib/company";

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/partners", label: "Partners" },
  { href: "/investors", label: "Investors" },
  { href: "/contact", label: "Contact" },
  { href: "/careers", label: "Careers" },
  { href: "/news", label: "News" },
  { href: "/help", label: "Help" },
  { href: "/legal", label: "Legal" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <ul className="footer-links">
        {LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
      <div className="footer-copy">
        <div>{COPYRIGHT}</div>
        <div>CIN {LEGAL_CIN}</div>
        <div>Registered office: {LEGAL_OFFICE}</div>
        <div>Governing law: India.</div>
        <div>
          <a href={`mailto:${ENQUIRY_EMAIL}`}>{ENQUIRY_EMAIL}</a>
        </div>
        <p>
          Nothing on this site is an offer of securities, and no return is stated or implied. Investor materials are available only under an NDA via {ENQUIRY_EMAIL}. The company is pre-revenue. No hall is operating.
        </p>
      </div>
    </footer>
  );
}
