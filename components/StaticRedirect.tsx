"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function StaticRedirect({ href, label }: { href: string; label: string }) {
  const router = useRouter();

  useEffect(() => {
    router.replace(href);
  }, [href, router]);

  return (
    <article className="sheet">
      <header className="page-intro">
        <p className="kicker">Moved</p>
        <h1>This page has moved.</h1>
        <p className="lede">
          <a href={href}>{label}</a>
        </p>
      </header>
    </article>
  );
}
