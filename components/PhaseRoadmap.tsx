import { ClaimBadge } from "@/components/ClaimBadge";
import { PHASES } from "@/lib/phases";

export function PhaseRoadmap() {
  return (
    <ol className="phase-list">
      {PHASES.map((phase) => (
        <li key={phase.id} className="phase-item">
          <div className="phase-id">{phase.id}</div>
          <div>
            <div className="phase-title">
              {phase.title} <ClaimBadge tag="Planned" />
            </div>
            <p className="phase-detail">{phase.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
