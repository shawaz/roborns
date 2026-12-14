"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import lightLogo from "../public/logo.png";
import darkLogo from "../public/logo-dark.png";

const MAIN_LINKS = [
  { href: "/technology", label: "Technology" },
  { href: "/server", label: "Compute" },
  { href: "/water", label: "Water" },
  { href: "/mineral", label: "Minerals" },
  { href: "/about", label: "About" },
];

const MORE_LINKS = [
  { href: "/roadmap", label: "Roadmap" },
  { href: "/team", label: "Team" },
  { href: "/career", label: "Careers" },
  { href: "/news", label: "News" },
  { href: "/help", label: "Help" },
  { href: "/legal", label: "Legal" },
];

function subscribeTheme(onStoreChange: () => void) {
  window.addEventListener("roborns-theme", onStoreChange);
  return () => window.removeEventListener("roborns-theme", onStoreChange);
}

function themeSnapshot() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const theme = useSyncExternalStore(subscribeTheme, themeSnapshot, () => "light");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  const toggleTheme = () => {
    const next = themeSnapshot() === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    document.documentElement.setAttribute("data-theme", next);
    window.dispatchEvent(new Event("roborns-theme"));
  };

  const logo = theme === "dark" ? darkLogo : lightLogo;

  return (
    <>
    <header className="site-header">
      <div className="nav-bar">
        <Link href="/" className="brand">
          <Image src={logo} alt="" width={36} height={36} />
          <span>ROBORNS</span>
        </Link>
        <ul className="nav-links">
          {MAIN_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button type="button" className="icon-btn" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link href="/contact" className="btn">
            Contact
          </Link>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
            <span className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
              {open ? "Close menu" : "Open menu"}
            </span>
          </button>
        </div>
      </div>
    </header>
      {open && (
        <div className="overlay" id="mobile-nav">
          <div className="overlay-top">
            <Link href="/" className="brand" onClick={close}>
              <Image src={logo} alt="" width={36} height={36} />
              <span>ROBORNS</span>
            </Link>
            <button type="button" className="icon-btn" onClick={() => setOpen(false)} aria-label="Close menu">
              <X size={20} />
            </button>
          </div>
          <nav aria-label="Primary">
            {MAIN_LINKS.map((link) => (
              <Link key={link.href} href={link.href} onClick={close}>
                {link.label}
              </Link>
            ))}
            <Link href="/contact" onClick={close}>
              Contact
            </Link>
          </nav>
          <div className="more">
            {MORE_LINKS.map((link) => (
              <Link key={link.href} href={link.href} onClick={close}>
                {link.label}
              </Link>
            ))}
            <button type="button" onClick={toggleTheme} style={{ background: "none", border: 0, color: "var(--muted)", font: "inherit", cursor: "pointer", padding: 0 }}>
              {theme === "dark" ? "Light theme" : "Dark theme"}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
