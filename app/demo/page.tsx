import type { Metadata } from "next";
import { StaticRedirect } from "@/components/StaticRedirect";

export const metadata: Metadata = {
  title: "How it works — Roborns",
  description: "The illustrative model has been removed. The story continues on the home page.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/" },
};

export default function DemoPage() {
  return <StaticRedirect href="/#how-it-works" label="Continue to how it works" />;
}
