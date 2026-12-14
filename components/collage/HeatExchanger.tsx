import { VIZ_LABEL } from "./label";

function Arrow({ dir }: { dir: "left" | "right" }) {
  const points = dir === "right" ? "2,6 16,6 16,2 26,9 16,16 16,12 2,12" : "24,6 10,6 10,2 0,9 10,16 10,12 24,12";
  return (
    <svg width="28" height="18" viewBox="0 0 28 18" aria-hidden="true">
      <polygon points={points} fill="currentColor" />
    </svg>
  );
}

export function HeatExchanger() {
  return (
    <figure className="exchanger" id="never-mixed">
      <div className="exchanger-stage">
        <div className="channel channel-hot">
          <h3>Dielectric fluid</h3>
          <p className="flow flow-hot">
            <Arrow dir="right" />
            Warm, from the tanks
          </p>
          <p>It stays in its own loop and goes back to the tanks. It never meets the seawater.</p>
        </div>
        <div className="plates">
          <span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" /><span aria-hidden="true" />
          <p>Thin titanium plates. Heat crosses here.</p>
        </div>
        <div className="channel channel-sea">
          <h3>Seawater</h3>
          <p className="flow flow-cold">
            <Arrow dir="left" />
            Drawn in from the coast
          </p>
          <p className="flow flow-hot">
            <Arrow dir="right" />
            Leaves warmer, toward distillation
          </p>
          <p>The opposite direction. It does not go back to the sea.</p>
        </div>
        <p className="never">Never mixed</p>
      </div>
      <figcaption>
        <span className="viz-label">{VIZ_LABEL}</span>
        <span className="viz-note">
          Two separate channels. Heat crosses the plates. The fluids never mix.
        </span>
      </figcaption>
    </figure>
  );
}
