import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex cursor-pointer items-center justify-center gap-2 font-semibold text-sm leading-5 tracking-[0.1px] transition-all duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100',
  {
    variants: {
      variant: {
        primary:
          'rounded-[var(--radius-md)] bg-primary text-primary-ink hover:bg-primary-hover',
        secondary:
          'rounded-[var(--radius-md)] border border-border bg-surface-muted text-on-surface-muted hover:bg-border',
        ink: 'rounded-[var(--radius-sm)] bg-ink text-surface hover:opacity-90',
        outline:
          'rounded-[var(--radius-sm)] border border-border bg-surface text-ink hover:bg-surface-muted',
        icon: 'rounded-[var(--radius-sm)] border border-border bg-surface text-ink hover:bg-surface-muted',
      },
      size: {
        default: 'px-6 py-2.5',
        sm: 'h-9 px-3 py-1.5 text-xs',
        compact: 'h-8 px-2.5 text-xs',
        icon: 'h-9 w-9 p-0',
        iconSm: 'h-8 w-8 p-0',
        full: 'w-full px-4 py-2.5',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  readonly asChild?: boolean;
  readonly children: ReactNode;
}

export function Button({
  className,
  variant,
  size,
  asChild = false,
  type = 'button',
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  return (
    <Comp
      type={asChild ? undefined : type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
