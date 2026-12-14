"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function StaticRedirect({ href, label }: { href: string; label: string }) {
  const router = useRouter();
  useEffect(() => {
    router.replace(href);
  }, [href, router]);
  return (
    <div className="page" style={{ minHeight: "40vh", padding: "6rem 2rem" }}>
      <p className="prose">
        This page has moved. <a href={href}>{label}</a>
      </p>
    </div>
  );
}
