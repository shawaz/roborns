"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/compute", label: "Compute" },
  { href: "/water", label: "Water" },
  { href: "/mineral", label: "Mineral" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/roadmap", label: "Roadmap" },
];

function current(pathname: string, href: string) {
  const path = pathname.replace(/\/$/, "") || "/";
  return path === href;
}

export default function Navbar() {
  const pathname = usePathname();
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenedAt(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header>
      <nav className="nav" aria-label="Primary">
        <Link href="/" className="wordmark">
          <i aria-hidden="true" />
          Roborns
        </Link>
        <ul className="nav-links">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} aria-current={current(pathname, link.href) ? "page" : undefined}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/contact" className="btn nav-enquire">Enquire</Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpenedAt(open ? null : pathname)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      <div id="site-menu" className={open ? "menu open" : "menu"} hidden={!open}>
        {LINKS.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpenedAt(null)}>
            {link.label}
          </Link>
        ))}
        <Link href="/contact" onClick={() => setOpenedAt(null)}>Enquire</Link>
        <Link href="/about" onClick={() => setOpenedAt(null)}>About</Link>
        <p className="menu-meta">Early-stage concept. Nothing is built.</p>
      </div>
    </header>
  );
}
