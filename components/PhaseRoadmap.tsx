import { ClaimBadge } from "@/components/ClaimBadge";
import { PHASES } from "@/lib/phases";

export function PhaseRoadmap() {
  return (
    <ol className="phase-list">
      {PHASES.map((phase) => (
        <li key={phase.id} className="phase-item">
          <div className="phase-id">{phase.id}</div>
          <h3 className="phase-title">
            {phase.title} <ClaimBadge tag="Planned" />
          </h3>
          <p className="note">{phase.detail}</p>
        </li>
      ))}
    </ol>
  );
}
