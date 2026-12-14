export function DemoFallback({ reason }: { reason: string }) {
  return (
    <div className="demo-fallback">
      <img src="/images/compute.webp" alt="Design visualisation of a compute hall" />
      <span className="design-caption">Design visualisation</span>
      <p>{reason}</p>
      <p className="demo-banner">Illustrative simulation — not performance data</p>
    </div>
  );
}
