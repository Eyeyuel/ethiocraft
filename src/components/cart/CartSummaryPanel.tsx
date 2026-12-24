import { Button } from '@/components/ui/Button';
import { useLanguage } from '@/i18n/LanguageContext';

export interface CartSummaryPanelProps {
  readonly subtotalUsd: number;
  readonly totalCount: number;
  readonly onProceed: () => void;
}

export function CartSummaryPanel({
  subtotalUsd,
  totalCount,
  onProceed,
}: CartSummaryPanelProps) {
  const { t } = useLanguage();
  const passportNote =
    totalCount === 1
      ? `1 ${t.cart.passportSingle}`
      : `${totalCount} ${t.cart.passportsIncluded}`;

  return (
    <aside className="flex flex-col gap-5 lg:sticky lg:top-24 lg:border-l lg:border-border lg:pl-10">
      <h2 className="font-display text-xl font-semibold text-ink">
        {t.cart.summaryTitle}
      </h2>

      <dl className="space-y-3 border-b border-border pb-5 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-ink-muted">{t.cart.subtotalLabel}</dt>
          <dd className="font-mono font-semibold text-ink tabular-nums">
            ${subtotalUsd}.00
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-ink-muted">{t.cart.passportsLabel}</dt>
          <dd className="text-right text-xs font-semibold text-verified">
            {passportNote}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-ink-muted">{t.cart.shippingLabel}</dt>
          <dd className="text-right font-mono text-xs text-ink-muted tabular-nums">
            $0.00 (Demo)
          </dd>
        </div>
      </dl>

      <div className="flex items-baseline justify-between gap-4">
        <span className="font-display text-lg font-semibold text-ink">
          {t.cart.totalLabel}
        </span>
        <span className="font-mono text-2xl font-semibold text-ink tabular-nums">
          ${subtotalUsd} USD
        </span>
      </div>

      <Button
        size="full"
        onClick={onProceed}
        className="h-11 rounded-[var(--radius-sm)]"
      >
        {t.cart.proceedCta} →
      </Button>

      <p className="text-xs leading-[18px] text-ink-muted">
        {t.cart.noChargeBody}
      </p>
    </aside>
  );
}
