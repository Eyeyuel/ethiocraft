import { AlertTriangle, Check, CheckCircle2, Copy, ShieldX } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useLanguage } from '@/i18n/LanguageContext';
import type { VerificationOutcome } from '@/types/manifest';

export interface DigestWellProps {
  readonly outcome: VerificationOutcome;
  readonly computedSha256: string;
  readonly providedSig?: string;
  readonly expectedShortHash?: string;
}

export function DigestWell({
  outcome,
  computedSha256,
  providedSig,
  expectedShortHash,
}: DigestWellProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(computedSha256);
      setCopied(true);
      toast.success(t.passport.copiedToast);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="space-y-3 rounded-[var(--radius-md)] border border-border bg-surface-muted p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-ink">
          {t.passport.digestHeading}
        </span>

        {outcome === 'verified' && (
          <Badge variant="verifiedCompact">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.passport.sigMatched}</span>
          </Badge>
        )}
        {outcome === 'verified_no_sig' && (
          <Badge variant="demo">
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.passport.sigMissing}</span>
          </Badge>
        )}
        {outcome === 'mismatch' && (
          <Badge variant="danger">
            <ShieldX className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.passport.sigMismatch}</span>
          </Badge>
        )}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <code className="flex-1 break-all rounded-[var(--radius-sm)] border border-border bg-surface px-3 py-2 font-mono text-xs font-medium text-ink tabular-nums">
          {computedSha256}
        </code>
        <Button
          variant="outline"
          size="sm"
          onClick={() => void handleCopy()}
          className="shrink-0"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-verified" aria-hidden="true" />
          ) : (
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          <span>{copied ? t.passport.copiedDigest : t.passport.copyDigest}</span>
        </Button>
      </div>

      {outcome === 'mismatch' && providedSig && expectedShortHash && (
        <div className="grid grid-cols-1 gap-2 pt-1 font-mono text-xs sm:grid-cols-2">
          <div className="rounded-[var(--radius-sm)] border border-danger/30 bg-danger-soft px-3 py-2 text-on-danger-soft">
            <span className="font-semibold">{t.passport.providedSigLabel}:</span>{' '}
            {providedSig}
          </div>
          <div className="rounded-[var(--radius-sm)] border border-border bg-surface px-3 py-2 text-ink-muted">
            <span className="font-semibold text-ink">{t.passport.expectedSigLabel}:</span>{' '}
            {expectedShortHash}
          </div>
        </div>
      )}
    </div>
  );
}
