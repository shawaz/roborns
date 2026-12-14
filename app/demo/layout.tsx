import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Illustrative model — Roborns",
  description: "An illustrative 3D drawing of a planned coastal facility. Not performance data.",
  path: "/demo",
});

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
