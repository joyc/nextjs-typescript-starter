import * as React from 'react';
import * as RadixProgress from '@radix-ui/react-progress';
import { cn } from '@/lib/utils';

export function Progress({ value = 0, className }: { value?: number; className?: string }) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <RadixProgress.Root value={pct} className={cn('relative h-2 w-full overflow-hidden rounded-full bg-muted', className)}>
      <RadixProgress.Indicator className="h-full w-full flex-1 bg-primary transition-transform" style={{ transform: `translateX(-${100 - pct}%)` }} />
    </RadixProgress.Root>
  );
}
