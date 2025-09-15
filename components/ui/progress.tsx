import * as React from "react";

export function Progress({ value = 0, className = "" }: { value?: number; className?: string }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className={`w-full h-2 rounded-full bg-stone-100 ${className}`}>
      <div className="h-2 rounded-full bg-black transition-all" style={{ width: `${pct}%` }} />
    </div>
  );
}

