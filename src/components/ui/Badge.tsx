import { cva, type VariantProps } from 'class-variance-authority';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full font-semibold text-xs leading-4 tracking-[0.25px]',
  {
    variants: {
      variant: {
        verified: 'bg-verified-soft text-on-verified-soft px-3 py-1',
        verifiedCompact: 'bg-verified-soft text-on-verified-soft px-2 py-1',
        demo: 'bg-accent-soft text-on-accent-soft px-3 py-1',
        danger: 'bg-danger-soft text-on-danger-soft px-3 py-1',
        numeric:
          'min-w-[20px] h-5 justify-center bg-primary text-primary-ink px-1.5 tabular-nums',
      },
    },
    defaultVariants: {
      variant: 'verified',
    },
  },
);

export interface BadgeProps extends VariantProps<typeof badgeVariants> {
  readonly children: ReactNode;
  readonly className?: string;
  readonly role?: 'status';
  readonly ariaHidden?: boolean;
}

export function Badge({
  children,
  variant,
  className,
  role,
  ariaHidden,
}: BadgeProps) {
  return (
    <span
      role={role}
      aria-hidden={ariaHidden}
      className={cn(badgeVariants({ variant }), className)}
    >
      {children}
    </span>
  );
}
