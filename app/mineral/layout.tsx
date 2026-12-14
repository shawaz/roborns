import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Minerals — Roborns",
  description: "A later lab phase for salts from brine. The plan is designed for zero liquid discharge. Not a product line, and not priced.",
  path: "/mineral",
  image: "/art/brine-960.webp",
});

export default function MineralLayout({ children }: { children: React.ReactNode }) {
  return children;
}
