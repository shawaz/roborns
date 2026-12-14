import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Compute Colocation — Roborns",
  description: "Planned colocation: space, power, and cooling. Pricing on request. No live hall and no rental calculator.",
  path: "/server",
  image: "/images/compute.webp",
});

export default function ServerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
