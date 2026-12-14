import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Infrastructure — Roborns",
  description: "Infrastructure enquiries continue to the contact form. Nothing is built.",
  path: "/infrastructure",
  image: "/art/coast-960.webp",
});

export default function InfrastructureLayout({ children }: { children: React.ReactNode }) {
  return children;
}
