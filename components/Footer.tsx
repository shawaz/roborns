import Link from "next/link";
import { EMAIL, LEGAL_ENTITY } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <p className="footer-title">Roborns</p>
          <p>
            A concept-stage venture of {LEGAL_ENTITY}. Coastal India.
          </p>
          <p style={{ marginTop: "0.8rem" }}>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </div>
        <div>
          <p className="footer-title">The project</p>
          <ul>
            <li><Link href="/technology">Technology</Link></li>
            <li><Link href="/server">Compute</Link></li>
            <li><Link href="/water">Water</Link></li>
            <li><Link href="/mineral">Minerals</Link></li>
            <li><Link href="/roadmap">Roadmap</Link></li>
          </ul>
        </div>
        <div>
          <p className="footer-title">Company</p>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/team">Team</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/career">Careers</Link></li>
            <li><Link href="/news">News</Link></li>
            <li><Link href="/help">Help</Link></li>
            <li><Link href="/legal">Legal</Link></li>
            <li><Link href="/investors">Investor materials</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap">
        <p className="fine" style={{ marginTop: "2rem" }}>
          © {new Date().getFullYear()} {LEGAL_ENTITY}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
