import { ArrowLeft, ExternalLink, QrCode, ScanLine } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { DemoScanClaimCard } from '@/components/passport/DemoScanClaimCard';
import { DigestWell } from '@/components/passport/DigestWell';
import { PassportStatusBanner } from '@/components/passport/PassportStatusBanner';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { useScanHistory } from '@/hooks/useScanHistory';
import { useSellerStore } from '@/hooks/useSellerStore';
import { useLanguage } from '@/i18n/LanguageContext';
import { getSellerSlugForProduct, localizeProduct } from '@/lib/catalog';
import { verifyCode } from '@/lib/verify';
import type { VerificationResult } from '@/types/manifest';

export interface PassportPageProps {
  readonly className?: string;
}

export function PassportPage({ className }: PassportPageProps) {
  const { code = '' } = useParams();
  const [searchParams] = useSearchParams();
  const sig = searchParams.get('sig');
  const { lang, t } = useLanguage();
  const { getRecord, recordScan, claimCertificate, resetCertificate } = useScanHistory();
  const { version } = useSellerStore();

  const [result, setResult] = useState<VerificationResult | null>(null);
  const lastRecordedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    void version;
    let active = true;
    const visitKey = `${code}|${sig ?? ''}`;

    void verifyCode(code, sig).then((res) => {
      if (!active) return;
      setResult(res);

      if (res.certificateId && lastRecordedKeyRef.current !== visitKey) {
        lastRecordedKeyRef.current = visitKey;
        recordScan(res.certificateId);
      }
    });

    return () => {
      active = false;
    };
  }, [code, sig, recordScan, version]);

  const routeHint = sig ? `/verify/${code}?sig=${sig}` : `/verify/${code}`;

  return (
    <div className={className}>
      <section className="mx-auto max-w-5xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/verify"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-muted hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.passport.backToVerify}</span>
          </Link>
          <span className="truncate font-mono text-xs text-ink-muted">{routeHint}</span>
        </div>

        {!result ? (
          <div className="space-y-4">
            <Skeleton className="h-24 w-full rounded-[var(--radius-lg)]" />
            <Skeleton className="h-72 w-full rounded-[var(--radius-lg)]" />
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
            className="space-y-6"
          >
            <PassportStatusBanner
              outcome={result.outcome}
              normalizedCode={result.certificateId ?? result.normalizedCode}
            />

            {result.certificate && result.certificateId && (
              <div className="overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface">
                <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 md:grid-cols-12">
                  {/* Registered Photo Comparison */}
                  {result.product && (
                    <div className="flex flex-col gap-2.5 md:col-span-5">
                      <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] border border-border bg-surface-muted">
                        <img
                          src={result.product.images[0]}
                          alt={localizeProduct(result.product, lang).title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="text-xs leading-[18px] text-ink-muted">
                        {t.passport.registeredPhotoCaption}
                      </p>
                      <Link
                        to={`/products/${result.product.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                      >
                        <span>{t.passport.viewProductLink}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  )}

                  {/* Metadata Grid */}
                  <dl
                    className={
                      result.product
                        ? 'grid grid-cols-1 gap-3 sm:grid-cols-2 md:col-span-7'
                        : 'grid grid-cols-1 gap-3 sm:grid-cols-2 md:col-span-12'
                    }
                  >
                    {(
                      [
                        [t.passport.fields.certificateId, result.certificateId, true],
                        [t.passport.fields.productId, result.certificate.productId, true],
                        ...(result.product
                          ? [
                              [
                                t.passport.fields.productTitle,
                                localizeProduct(result.product, lang).title,
                                false,
                              ],
                            ]
                          : []),
                        [t.passport.fields.issuer, result.certificate.issuer, false],
                        [t.passport.fields.issuedAt, result.certificate.issuedAt, true],
                        [t.passport.fields.batchCode, result.certificate.batchCode, true],
                        ...(result.product
                          ? [
                              [
                                t.passport.fields.originRegion,
                                localizeProduct(result.product, lang).originRegion,
                                false,
                              ],
                              [
                                t.passport.fields.artisanGroup,
                                localizeProduct(result.product, lang).artisanGroup,
                                false,
                              ],
                            ]
                          : []),
                        [
                          t.passport.fields.verificationMode,
                          t.passport.modes[result.outcome],
                          false,
                        ],
                      ] as Array<[string, string, boolean]>
                    ).map(([label, value, isMono]) => (
                      <div
                        key={label}
                        className="rounded-[var(--radius-sm)] border border-border bg-surface-muted/60 px-3.5 py-2.5"
                      >
                        <dt className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                          {label}
                        </dt>
                        <dd
                          className={
                            isMono
                              ? 'mt-0.5 font-mono text-xs font-medium text-ink tabular-nums sm:text-[13px]'
                              : 'mt-0.5 text-sm font-medium text-ink'
                          }
                        >
                          {label === t.passport.fields.artisanGroup &&
                          result.product &&
                          getSellerSlugForProduct(result.product) ? (
                            <Link
                              to={`/sellers/${getSellerSlugForProduct(result.product)}`}
                              className="font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                              {value}
                            </Link>
                          ) : (
                            value
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {result.computedSha256 && (
                  <div className="border-t border-border p-5 sm:p-6">
                    <DigestWell
                      outcome={result.outcome}
                      computedSha256={result.computedSha256}
                      providedSig={result.providedSig}
                      expectedShortHash={result.expectedShortHash}
                    />
                  </div>
                )}
              </div>
            )}

            {result.certificateId && (
              <DemoScanClaimCard
                record={getRecord(result.certificateId)}
                canClaim={
                  result.outcome === 'verified' || result.outcome === 'verified_no_sig'
                }
                onClaim={() => claimCertificate(result.certificateId!)}
                onReset={() => resetCertificate(result.certificateId!)}
              />
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild>
                <Link to="/verify">
                  <ScanLine className="h-4 w-4" aria-hidden="true" />
                  <span>{t.passport.scanAnother}</span>
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <Link to="/qr-cards">
                  <QrCode className="h-4 w-4" aria-hidden="true" />
                  <span>{t.passport.openQrCards}</span>
                </Link>
              </Button>
            </div>
          </motion.div>
        )}
      </section>
    </div>
  );
}
