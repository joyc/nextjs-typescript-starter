import * as React from 'react';
import * as RadixLabel from '@radix-ui/react-label';
import { cn } from '@/lib/utils';

export function Label({ className, ...props }: React.ComponentPropsWithoutRef<typeof RadixLabel.Root>) {
  return <RadixLabel.Root className={cn('text-sm text-stone-700', className)} {...props} />;
}
