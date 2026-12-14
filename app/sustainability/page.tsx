import { PageIntro } from "@/components/collage/PageIntro";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta({
  title: "Sustainability — Roborns",
  description: "Roborns will publish water and energy figures only with a method and a baseline. None are published now.",
  path: "/sustainability",
});

export default function SustainabilityPage() {
  return (
    <article className="sheet">
      <PageIntro
        kicker="Sustainability"
        title={<>No figures <em>yet.</em></>}
        lede="A coastal hall that keeps server heat for distillation is the idea. Until something is built and measured, this page does not state a power-usage number, a recovery percentage, or a carbon saving."
      />
      <div className="prose">
        <p>
          When numbers are published, each one will name its method and, where a comparison is made, the baseline. A number without that context will not be posted.
        </p>
        <p>
          The plan is designed for zero liquid discharge. No water would go back to the sea. That is a design goal, and this page does not turn it into a measured claim.
        </p>
      </div>
    </article>
  );
}
