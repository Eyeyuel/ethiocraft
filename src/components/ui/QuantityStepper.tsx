import { Minus, Plus } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';

export interface QuantityStepperProps {
  readonly value: number;
  readonly min?: number;
  readonly max?: number;
  readonly onChange: (next: number) => void;
  readonly size?: 'sm' | 'md';
  readonly className?: string;
  readonly label?: string;
}

export function QuantityStepper({
  value,
  min = 1,
  max = 20,
  onChange,
  size = 'md',
  className,
  label,
}: QuantityStepperProps) {
  const { t } = useLanguage();
  const btnClass = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9';
  const groupLabel = label ?? t.product.quantityLabel;

  return (
    <div
      role="group"
      aria-label={groupLabel}
      className={cn(
        'inline-flex items-center rounded-[var(--radius-sm)] border border-border bg-surface',
        className,
      )}
    >
      <button
        type="button"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
        aria-label={t.product.decreaseQtyAria}
        className={cn(
          'inline-flex cursor-pointer items-center justify-center rounded-l-[var(--radius-sm)] text-ink transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40',
          btnClass,
        )}
      >
        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <span
        className="min-w-8 px-2 text-center text-sm font-semibold text-ink tabular-nums"
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
        aria-label={t.product.increaseQtyAria}
        className={cn(
          'inline-flex cursor-pointer items-center justify-center rounded-r-[var(--radius-sm)] text-ink transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40',
          btnClass,
        )}
      >
        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
