"use client";
import * as React from "react";

export function Dialog({ open, onOpenChange, children }: { open: boolean; onOpenChange: (v: boolean) => void; children: React.ReactNode; }) {
  React.useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [open]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={() => onOpenChange(false)} />
      <div className="relative z-10 w-full max-w-md rounded-xl bg-white shadow-lg border border-stone-200">
        {children}
      </div>
    </div>
  );
}

export function DialogHeader({ children }: { children: React.ReactNode }) {
  return <div className="px-4 py-3 border-b border-stone-100">{children}</div>;
}
export function DialogTitle({ children }: { children: React.ReactNode }) {
  return <h3 className="text-lg font-semibold text-stone-900">{children}</h3>;
}
export function DialogContent({ children }: { children: React.ReactNode }) {
  return <div className="px-4 py-4">{children}</div>;
}
export function DialogFooter({ children }: { children: React.ReactNode }) {
  return <div className="px-4 py-3 border-t border-stone-100 flex gap-3 justify-end">{children}</div>;
}

