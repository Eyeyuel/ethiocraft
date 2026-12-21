import { AlertTriangle, CheckCircle2, RotateCcw, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/Badge';
import { Banner } from '@/components/ui/Banner';
import { Button } from '@/components/ui/Button';
import type { ScanRecord } from '@/hooks/useScanHistory';
import { useLanguage } from '@/i18n/LanguageContext';

export interface DemoScanClaimCardProps {
  readonly record: ScanRecord;
  readonly canClaim: boolean;
  readonly onClaim: () => void;
  readonly onReset: () => void;
}

export function DemoScanClaimCard({
  record,
  canClaim,
  onClaim,
  onReset,
}: DemoScanClaimCardProps) {
  const { t } = useLanguage();
  const showDuplicateWarning = record.scanCount >= 2;

  const handleReset = () => {
    onReset();
    toast(t.passport.resetToast);
  };

  return (
    <div className="space-y-3 rounded-[var(--radius-md)] border border-border bg-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-ink">
            {t.passport.scanSectionTitle}
          </h3>
          <p className="mt-0.5 text-xs text-ink-muted">{t.passport.claimedNote}</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full border border-border bg-surface-muted px-3 py-1 font-mono text-xs font-semibold text-ink tabular-nums">
            {t.passport.scanCountLabel}: {record.scanCount}
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center gap-1 rounded-[var(--radius-sm)] border border-border px-2.5 py-1 text-xs font-medium text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>{t.passport.resetDemo}</span>
          </button>
        </div>
      </div>

      {showDuplicateWarning && (
        <Banner
          variant="warning"
          role="alert"
          icon={<AlertTriangle className="h-4 w-4" aria-hidden="true" />}
          title={t.passport.duplicateWarningTitle}
        >
          {t.passport.duplicateWarningBody}
        </Banner>
      )}

      {canClaim && (
        <div className="pt-1">
          {record.claimed ? (
            <Badge variant="verified" role="status">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.passport.claimedBadge}</span>
            </Badge>
          ) : (
            <Button variant="secondary" onClick={onClaim}>
              <ShieldCheck className="h-4 w-4 text-verified" aria-hidden="true" />
              <span>{t.passport.claimButton}</span>
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
