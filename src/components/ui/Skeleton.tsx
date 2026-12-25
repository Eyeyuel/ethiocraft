import { cn } from '@/lib/utils';

export interface SkeletonProps {
  readonly className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('linen-shimmer rounded-[var(--radius-sm)]', className)}
    />
  );
}
