import { AlertTriangle, CheckCircle2, RotateCcw, Shield, ShieldCheck } from 'lucide-react';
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
    <div className="space-y-3 border-t border-border pt-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Shield
            className={
              showDuplicateWarning
                ? 'h-4 w-4 shrink-0 text-accent'
                : 'h-4 w-4 shrink-0 text-verified'
            }
            aria-hidden="true"
          />
          <span className="text-xs font-semibold text-ink tabular-nums">
            {t.passport.scanCountLabel}: #{record.scanCount}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {canClaim &&
            (record.claimed ? (
              <Badge variant="verifiedCompact" role="status">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.passport.claimedBadge}</span>
              </Badge>
            ) : (
              <Button variant="secondary" size="compact" onClick={onClaim}>
                <ShieldCheck className="h-3.5 w-3.5 text-verified" aria-hidden="true" />
                <span>{t.passport.claimButton}</span>
              </Button>
            ))}

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex cursor-pointer items-center gap-1 rounded-[var(--radius-sm)] px-2 py-1 text-xs font-semibold text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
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
    </div>
  );
}
