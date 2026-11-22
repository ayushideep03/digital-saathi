import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors select-none disabled:opacity-50 disabled:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-navy text-white hover:bg-navy-700 shadow-soft',
        teal: 'bg-teal text-white hover:bg-teal-700 shadow-soft',
        secondary: 'bg-white text-navy border border-line hover:border-navy/40 hover:bg-softblue',
        ghost: 'text-navy hover:bg-navy-50',
        danger: 'bg-danger text-white hover:bg-danger/90',
        link: 'text-teal underline underline-offset-4 hover:text-teal-700 px-0 min-h-0',
      },
      size: {
        md: 'min-h-12 px-5 text-[1.0625rem]',
        lg: 'min-h-14 px-6 text-[1.125rem]',
        sm: 'min-h-11 px-4 text-base',
        icon: 'size-12',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild, ...props }, ref) => {
  const Comp = asChild ? Slot : 'button';
  return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
});
Button.displayName = 'Button';
