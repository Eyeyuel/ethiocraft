import { cva, type VariantProps } from 'class-variance-authority';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const bannerVariants = cva(
  'flex w-full items-start gap-3 rounded-[var(--radius-md)] border border-border p-4',
  {
    variants: {
      variant: {
        verified: 'bg-verified-soft text-on-verified-soft',
        warning: 'bg-accent-soft text-on-accent-soft',
        danger: 'bg-danger-soft text-on-danger-soft',
        neutral: 'bg-surface-muted text-on-surface-muted',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
);

export interface BannerProps extends VariantProps<typeof bannerVariants> {
  readonly icon?: ReactNode;
  readonly title?: string;
  readonly children: ReactNode;
  readonly className?: string;
  readonly role?: 'region' | 'status' | 'alert';
}

export function Banner({
  icon,
  title,
  children,
  variant,
  className,
  role = 'region',
}: BannerProps) {
  return (
    <div role={role} className={cn(bannerVariants({ variant }), className)}>
      {icon && <span className="mt-0.5 shrink-0">{icon}</span>}
      <div className="min-w-0 flex-1">
        {title && (
          <h3 className="text-base font-semibold leading-6">{title}</h3>
        )}
        <div className="text-sm leading-[22px]">{children}</div>
      </div>
    </div>
  );
}
