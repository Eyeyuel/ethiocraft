import { FlaskConical, ShieldCheck } from 'lucide-react';
import { Banner } from '@/components/ui/Banner';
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
    <aside className="flex flex-col gap-4 rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:p-6">
      <h2 className="font-display text-xl font-semibold text-ink">
        {t.cart.summaryTitle}
      </h2>

      <dl className="space-y-3 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-ink-muted">{t.cart.subtotalLabel}</dt>
          <dd className="font-semibold text-ink tabular-nums">${subtotalUsd}</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="inline-flex items-center gap-1.5 text-ink-muted">
            <ShieldCheck className="h-4 w-4 text-verified" aria-hidden="true" />
            <span>{t.cart.passportsLabel}</span>
          </dt>
          <dd className="text-right text-xs font-medium text-ink">{passportNote}</dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-ink-muted">{t.cart.shippingLabel}</dt>
          <dd className="text-right text-xs text-ink-muted">{t.cart.shippingNote}</dd>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-border pt-3 text-base">
          <dt className="font-semibold text-ink">{t.cart.totalLabel}</dt>
          <dd className="font-display text-2xl font-semibold text-ink tabular-nums">
            ${subtotalUsd} <span className="font-sans text-xs font-semibold text-ink-muted">USD</span>
          </dd>
        </div>
      </dl>

      <Banner
        variant="warning"
        icon={<FlaskConical className="h-4 w-4" aria-hidden="true" />}
        title={t.cart.noChargeTitle}
      >
        {t.cart.noChargeBody}
      </Banner>

      <Button size="full" onClick={onProceed}>
        {t.cart.proceedCta}
      </Button>
    </aside>
  );
}
