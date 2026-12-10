import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/src/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold transition-all duration-200 disabled:pointer-events-none disabled:opacity-45 active:scale-[0.98] cursor-pointer select-none',
  {
    variants: {
      variant: {
        default: 'bg-[#050505] text-[#F8F9F8] hover:bg-[#222222] shadow-sm',
        lime: 'bg-[#C3F535] text-[#050505] hover:bg-[#CEF855] shadow-sm',
        pistachio: 'bg-[#CFE6BF] text-[#050505] hover:bg-[#DFEFD4]',
        soft: 'bg-[#EEF1EC] text-[#050505] hover:bg-[#E2E7DF]',
        outline:
          'border border-[#050505]/15 bg-white text-[#050505] hover:bg-[#F8F9F8]',
        darkOutline:
          'border border-white/18 bg-[#1A1A1A] text-[#F8F9F8] hover:bg-[#2A2A2A]',
        ghost: 'text-[#050505] hover:bg-[#050505]/6',
        darkGhost: 'text-[#F8F9F8] hover:bg-white/10',
        caution: 'bg-[#B42343] text-white hover:bg-[#9B1D39] shadow-sm',
        cautionSoft:
          'bg-[#F7E3E0] text-[#B42343] border border-[#B42343]/20 hover:bg-[#F3D4CF]',
      },
      size: {
        default: 'min-h-[48px] px-5 py-3 text-[15px]',
        lg: 'min-h-[56px] px-6 py-3.5 text-[16px]',
        sm: 'min-h-[44px] px-4 py-2 text-[14px]',
        icon: 'min-h-[48px] min-w-[48px] p-2.5',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
