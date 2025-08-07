import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

export function Logo({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <div className={cn("flex items-center gap-2 font-headline text-2xl font-bold text-primary", className)}>
        Learners<span className="text-accent">.</span>Digital
    </div>
  );
}
