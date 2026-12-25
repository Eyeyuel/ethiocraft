import { Download, Printer } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { LoomDiamondPulse } from '@/components/TibebLoader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent } from '@/components/ui/Dialog';
import { useLanguage } from '@/i18n/LanguageContext';
import { getCertificateById } from '@/lib/catalog';
import { generateQrDataUrl, getRuntimeBaseUrl } from '@/lib/qr';
import { buildVerifyPath, getShortHash } from '@/lib/verify';

export interface QrTagTarget {
  readonly shopName: string;
  readonly productTitle: string;
  readonly productImage: string;
  readonly productId: string;
  readonly certificateId: string;
  readonly orderReferenceId?: string;
}

export interface OrderQrTagModalProps {
  readonly target: QrTagTarget | null;
  readonly onOpenChange: (open: boolean) => void;
}

export function OrderQrTagModal({
  target,
  onOpenChange,
}: OrderQrTagModalProps) {
  const { t } = useLanguage();
  const [qrState, setQrState] = useState<{
    key: string;
    dataUrl: string;
  } | null>(null);

  const certificate = target ? getCertificateById(target.certificateId) : undefined;
  const shortHash = certificate ? getShortHash(certificate.payloadSha256) : undefined;
  const verifyPath = target
    ? buildVerifyPath(target.certificateId, shortHash)
    : '';
  const payloadUrl = target ? `${getRuntimeBaseUrl()}${verifyPath}` : '';

  useEffect(() => {
    if (!target || !payloadUrl) return;
    let active = true;
    const key = payloadUrl;

    void generateQrDataUrl(payloadUrl, 360).then((url) => {
      if (active) setQrState({ key, dataUrl: url });
    });

    return () => {
      active = false;
    };
  }, [target, payloadUrl]);

  const dataUrl = qrState?.key === payloadUrl ? qrState.dataUrl : '';

  const handleDownload = () => {
    if (!target || !dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    const suffix = target.orderReferenceId
      ? `${target.orderReferenceId}-${target.certificateId}`
      : target.certificateId;
    link.download = `${suffix}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    toast.success(t.seller.tagDownloadedToast);
  };

  return (
    <Dialog open={Boolean(target)} onOpenChange={onOpenChange}>
      <DialogContent
        title={
          target?.orderReferenceId
            ? t.seller.tagModalTitle
            : t.seller.tagModalProductTitle
        }
        description={t.seller.tagModalDescription}
        closeAriaLabel={t.seller.cancelButton}
        className="max-w-[420px]"
      >
        {target && (
          <div className="flex flex-col gap-5 p-6">
            <div className="print-card flex flex-col items-center gap-4 rounded-[var(--radius-md)] border-2 border-dashed border-border bg-bg p-5">
              <div className="flex w-full items-center justify-between gap-2">
                <span className="font-display text-base font-semibold text-ink">
                  {t.brand.name}
                </span>
                <Badge variant="verifiedCompact">{t.seller.tagBadge}</Badge>
              </div>

              <div className="flex w-full items-center gap-3">
                <img
                  src={target.productImage}
                  alt={target.productTitle}
                  className="h-10 w-10 shrink-0 rounded-[var(--radius-sm)] object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink">
                    {target.shopName}
                  </p>
                  <p className="truncate font-mono text-xs text-ink-muted tabular-nums">
                    {target.orderReferenceId ?? target.productTitle}
                  </p>
                </div>
              </div>

              <div className="flex h-[180px] w-[180px] items-center justify-center rounded-[var(--radius-md)] border border-border bg-surface p-2">
                {dataUrl ? (
                  <img
                    src={dataUrl}
                    alt={`${t.qrCards.qrAltPrefix} ${target.certificateId}`}
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="linen-shimmer flex h-full w-full flex-col items-center justify-center gap-2 rounded-[var(--radius-sm)]">
                    <LoomDiamondPulse size="sm" />
                    <span className="text-[11px] font-semibold text-ink-muted">
                      {t.loading.preparingQr}
                    </span>
                  </div>
                )}
              </div>

              <dl className="grid w-full grid-cols-2 gap-3 border-t border-border pt-3">
                <div>
                  <dt className="text-xs font-semibold text-ink-muted">
                    {t.seller.tagCertLabel}
                  </dt>
                  <dd className="font-mono text-xs font-medium text-ink tabular-nums">
                    {target.certificateId}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-ink-muted">
                    {t.seller.tagSkuLabel}
                  </dt>
                  <dd className="font-mono text-xs font-medium text-ink tabular-nums">
                    {target.productId}
                  </dd>
                </div>
              </dl>

              <p className="text-center text-xs font-semibold text-ink-muted">
                {t.seller.tagFooterNote}
              </p>
            </div>

            <div className="no-print grid grid-cols-2 gap-2.5">
              <Button
                onClick={() => window.print()}
                className="rounded-[var(--radius-sm)]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>{t.seller.printTagButton}</span>
              </Button>
              <Button
                variant="secondary"
                onClick={handleDownload}
                disabled={!dataUrl}
                className="rounded-[var(--radius-sm)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.seller.downloadPngButton}</span>
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
