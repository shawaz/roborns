import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Mineral Supply — Roborns",
  description: "A later lab phase for salts from brine. Not a product line, and not priced.",
  path: "/mineral",
  image: "/images/minerals.webp",
});

export default function MineralLayout({ children }: { children: React.ReactNode }) {
  return children;
}
