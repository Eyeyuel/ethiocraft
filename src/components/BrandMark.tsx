import { cn } from '@/lib/utils';

export interface BrandMarkProps {
  /** Uses semantic Tailwind sizing classes (e.g. "h-8 w-8", "h-9 w-9"). */
  readonly className?: string;
}

/**
 * The "Tibeb Seal" — EthioCraft Verify & Market's brand mark.
 * Fuses an Ethiopian tibeb woven diamond motif with an inner verification check.
 * Designed in collaboration with Stitch (node_4498313497930141953).
 */
export function BrandMark({ className }: BrandMarkProps) {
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
        className="stroke-primary-ink"
      />
      <path
        d="M12 16.5L15 19.5L23 11.5"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-primary-ink"
      />
    </svg>
  );
}
