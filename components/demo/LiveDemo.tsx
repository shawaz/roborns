"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useState } from "react";
import { FacilityScene, type ViewId } from "./FacilityScene";
import { DemoFallback } from "./DemoFallback";
import { PARTS, illustrate, type PartId } from "./simulation";

const VIEWS: { id: ViewId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "cooling", label: "Cooling" },
  { id: "water", label: "Water" },
  { id: "mineral", label: "Mineral" },
];

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function LiveDemo() {
  const [ready, setReady] = useState<"pending" | "webgl" | "fallback">("pending");
  const [reason, setReason] = useState("Checking graphics…");
  const [load, setLoad] = useState(45);
  const [day, setDay] = useState(true);
  const [tick, setTick] = useState(0);
  const [view, setView] = useState<ViewId>("overview");
  const [part, setPart] = useState<PartId | null>("halls");
  const [night, setNight] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !hasWebGL()) {
      setReason(reduce ? "Motion is reduced, so the moving model stays a still image." : "This browser has no WebGL, so the model stays a still image.");
      setReady("fallback");
      return;
    }
    setReady("webgl");
    const id = window.setInterval(() => setTick((n) => n + 1), 1000);
    const el = document.documentElement;
    const read = () => setNight((el.getAttribute("data-theme") || "dark") !== "light");
    read();
    const obs = new MutationObserver(read);
    obs.observe(el, { attributes: true, attributeFilter: ["data-theme"] });
    return () => {
      window.clearInterval(id);
      obs.disconnect();
    };
  }, []);

  const reading = illustrate({ load, day }, tick);
  const selected = part ? PARTS[part] : null;

  return (
    <div className="demo-shell">
      <p className="demo-banner">Illustrative simulation — not performance data</p>
      {ready === "webgl" ? (
        <div className="demo-stage">
          <Canvas
            style={{ width: "100%", height: "100%" }}
            camera={{ position: [14, 10, 14], fov: 42, near: 0.1, far: 80 }}
            dpr={[1, 1.25]}
            gl={{ antialias: false, powerPreference: "high-performance" }}
          >
            <FacilityScene view={view} flow={reading.flowIndex} selected={part} onPick={setPart} night={night} />
          </Canvas>
          {selected && (
            <aside className="demo-popover">
              <h2>{selected.title}</h2>
              <p>{selected.body}</p>
            </aside>
          )}
        </div>
      ) : (
        <DemoFallback reason={reason} />
      )}

      <div className="demo-controls">
        <label>
          IT load index {Math.round(reading.load)}
          <input type="range" min={0} max={100} value={load} onChange={(e) => setLoad(Number(e.target.value))} />
        </label>
        <div className="demo-toggle">
          <button type="button" className={day ? "on" : ""} onClick={() => setDay(true)}>Day scenario</button>
          <button type="button" className={!day ? "on" : ""} onClick={() => setDay(false)}>Night scenario</button>
        </div>
        <div className="demo-views">
          {VIEWS.map((item) => (
            <button key={item.id} type="button" className={view === item.id ? "on" : ""} onClick={() => setView(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
        <dl className="demo-readout">
          <div><dt>Inlet</dt><dd>{reading.inletC.toFixed(1)}°</dd></div>
          <div><dt>Outlet</dt><dd>{reading.outletC.toFixed(1)}°</dd></div>
          <div><dt>Flow index</dt><dd>{reading.flowIndex.toFixed(0)}</dd></div>
          <div><dt>Fresh index</dt><dd>{reading.freshIndex.toFixed(0)}</dd></div>
          <div><dt>Brine index</dt><dd>{reading.brineIndex.toFixed(0)}</dd></div>
        </dl>
      </div>
    </div>
  );
}
