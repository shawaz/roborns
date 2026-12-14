import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Water — Roborns",
  description: "A later phase of the Roborns plan: low-temperature distillation using waste heat. The plan is designed for zero liquid discharge. Not operating, and not priced.",
  path: "/water",
  image: "/art/distill-960.webp",
});

export default function WaterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
