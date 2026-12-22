import {
  CheckCircle2,
  Download,
  ExternalLink,
  HelpCircle,
  QrCode,
  ShieldAlert,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { useLanguage } from '@/i18n/LanguageContext';
import { generateQrDataUrl } from '@/lib/qr';

export type QrCardKind = 'valid' | 'tampered' | 'unknown';

export interface QrPrintCardProps {
  readonly kind: QrCardKind;
  readonly certificateId: string;
  readonly sku?: string;
  readonly title: string;
  readonly description?: string;
  readonly batchCode?: string;
  readonly verifyPath: string;
  readonly fullUrl: string;
  readonly fileName: string;
}

export function QrPrintCard({
  kind,
  certificateId,
  sku,
  title,
  description,
  batchCode,
  verifyPath,
  fullUrl,
  fileName,
}: QrPrintCardProps) {
  const { t } = useLanguage();
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void generateQrDataUrl(fullUrl, 400).then((url) => {
      if (active) setDataUrl(url);
    });
    return () => {
      active = false;
    };
  }, [fullUrl]);

  const handleDownload = () => {
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    toast.success(t.qrCards.downloadToast, { description: fileName });
  };

  return (
    <article className="print-card flex h-full flex-col gap-3 rounded-[var(--radius-lg)] border-2 border-dashed border-border bg-surface p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] bg-primary text-primary-ink">
            <QrCode className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="font-display text-sm font-semibold text-ink">
            {t.brand.name}
          </span>
        </div>

        {kind === 'valid' && (
          <Badge variant="verifiedCompact">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.qrCards.validBadge}</span>
          </Badge>
        )}
        {kind === 'tampered' && (
          <Badge variant="danger">
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.qrCards.testTamperedBadge}</span>
          </Badge>
        )}
        {kind === 'unknown' && (
          <Badge variant="demo">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.qrCards.testUnknownBadge}</span>
          </Badge>
        )}
      </div>

      <div className="mx-auto aspect-square w-full max-w-[200px] overflow-hidden rounded-[var(--radius-sm)] border border-border bg-surface p-2">
        {dataUrl ? (
          <img
            src={dataUrl}
            alt={`${t.qrCards.qrAltPrefix} ${certificateId}`}
            className="h-full w-full object-contain"
          />
        ) : (
          <Skeleton className="h-full w-full" />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 text-center">
        <h2 className="font-display text-lg font-semibold leading-6 text-ink">
          {title}
        </h2>
        {description && (
          <p className="text-xs leading-[18px] text-ink-muted">{description}</p>
        )}

        <dl className="mt-1 space-y-1 rounded-[var(--radius-sm)] border border-border bg-surface-muted/70 p-2.5 text-left font-mono text-[11px] text-ink">
          <div className="flex justify-between gap-2">
            <dt className="text-ink-muted">CERT</dt>
            <dd className="font-semibold tabular-nums">{certificateId}</dd>
          </div>
          {sku && (
            <div className="flex justify-between gap-2">
              <dt className="text-ink-muted">SKU</dt>
              <dd className="tabular-nums">{sku}</dd>
            </div>
          )}
          {batchCode && (
            <div className="flex justify-between gap-2">
              <dt className="text-ink-muted">BATCH</dt>
              <dd className="tabular-nums">{batchCode}</dd>
            </div>
          )}
        </dl>

        <p className="truncate font-mono text-[10px] text-ink-muted">{verifyPath}</p>
        <p className="text-[11px] font-medium text-ink-muted">{t.qrCards.noPiiNote}</p>
      </div>

      <div className="no-print mt-auto flex items-center gap-2 pt-2">
        <Button asChild variant="secondary" size="sm" className="flex-1">
          <Link to={verifyPath}>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.qrCards.previewLink}</span>
          </Link>
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={!dataUrl}
          onClick={handleDownload}
          aria-label={`${t.qrCards.downloadPng} ${certificateId}`}
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="sr-only sm:not-sr-only">{t.qrCards.downloadPng}</span>
        </Button>
      </div>
    </article>
  );
}
