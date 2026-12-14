import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Water Offtake — Roborns",
  description: "A later phase of the Roborns plan: low-temperature distillation using waste heat. Not operating, and not priced.",
  path: "/water",
  image: "/images/water.webp",
});

export default function WaterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
