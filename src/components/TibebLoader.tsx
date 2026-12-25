import { Skeleton } from '@/components/ui/Skeleton';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';

export interface LoomDiamondPulseProps {
  readonly size?: 'sm' | 'md';
  readonly className?: string;
}

/**
 * Three interlocking rotated diamonds in terracotta, ochre gold, and forest green
 * pulsing like warp threads on an Ethiopian pit loom.
 */
export function LoomDiamondPulse({
  size = 'sm',
  className,
}: LoomDiamondPulseProps) {
  const dim = size === 'sm' ? 'h-2 w-2' : 'h-2.5 w-2.5';
  return (
    <span
      aria-hidden="true"
      className={cn('inline-flex items-center gap-1.5', className)}
    >
      <span className={cn('anim-diamond-1 inline-block rounded-[1px] bg-primary', dim)} />
      <span className={cn('anim-diamond-2 inline-block rounded-[1px] bg-accent', dim)} />
      <span className={cn('anim-diamond-3 inline-block rounded-[1px] bg-verified', dim)} />
    </span>
  );
}

export interface DrawingTibebSealProps {
  readonly className?: string;
}

/**
 * Self-drawing Tibeb Seal mark for verification and certificate loading moments.
 */
export function DrawingTibebSeal({ className }: DrawingTibebSealProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn('h-9 w-9 shrink-0', className)}
    >
      <rect width="32" height="32" rx="7" className="fill-primary" />
      <path
        d="M20.25 10.25L16 6L6 16L16 26L26 16L24.25 14.25"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="anim-seal-diamond stroke-primary-ink"
      />
      <path
        d="M12 16.5L15 19.5L23 11.5"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="anim-seal-check stroke-primary-ink"
      />
    </svg>
  );
}

export interface WovenThreadBarProps {
  readonly className?: string;
}

/**
 * Minimal 3px horizontal ribbon gliding with terracotta, ochre gold, and forest green.
 */
export function WovenThreadBar({ className }: WovenThreadBarProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative h-[3px] w-full overflow-hidden rounded-full bg-border',
        className,
      )}
    >
      <div className="anim-loom-glide absolute inset-y-0 left-0 w-2/5 rounded-full" />
    </div>
  );
}

export interface RouteFallbackProps {
  readonly className?: string;
}

/**
 * Polished lazy-route transition fallback matching the EthioCraft editorial layout.
 */
export function RouteFallback({ className }: RouteFallbackProps) {
  const { t } = useLanguage();

  return (
    <div
      role="status"
      aria-busy="true"
      className={cn('flex w-full flex-col', className)}
    >
      <WovenThreadBar className="rounded-none" />
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <DrawingTibebSeal className="h-8 w-8" />
          <div className="flex items-center gap-2.5 text-sm font-semibold text-ink-muted">
            <span>{t.loading.loadingPage}</span>
            <LoomDiamondPulse size="sm" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface"
            >
              <Skeleton className="aspect-[4/3] w-full rounded-none" />
              <div className="flex flex-col gap-2.5 p-4">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="mt-2 h-10 w-full rounded-[var(--radius-md)]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
