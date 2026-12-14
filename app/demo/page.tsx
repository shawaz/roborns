"use client";

import dynamic from "next/dynamic";
import { DemoFallback } from "@/components/demo/DemoFallback";

const LiveDemo = dynamic(() => import("@/components/demo/LiveDemo"), {
  ssr: false,
  loading: () => <DemoFallback reason="Loading the illustrative model…" />,
});

export default function DemoPage() {
  return (
    <div className="page demo-page">
      <LiveDemo />
    </div>
  );
}
