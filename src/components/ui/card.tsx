import * as React from 'react';
import { cn } from '@/src/lib/utils';

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'rounded-[22px] bg-white text-[#050505] border border-[#050505]/8 shadow-[0_4px_20px_rgba(5,5,5,0.04)]',
      className
    )}
    {...props}
  />
));
Card.displayName = 'Card';

export { Card };
