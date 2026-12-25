import { ArrowLeft, GitCompareArrows, QrCode, ScanLine } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { DemoScanClaimCard } from '@/components/passport/DemoScanClaimCard';
import { DigestWell } from '@/components/passport/DigestWell';
import { PassportStatusBanner } from '@/components/passport/PassportStatusBanner';
import {
  DrawingTibebSeal,
  LoomDiamondPulse,
  WovenThreadBar,
} from '@/components/TibebLoader';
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

  return (
    <div className={className}>
      <section className="mx-auto w-full max-w-[1200px] space-y-6 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/verify"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.passport.backToVerify}</span>
          </Link>
        </div>

        {!result ? (
          <div
            role="status"
            aria-busy="true"
            className="overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface"
          >
            <WovenThreadBar className="rounded-none" />
            <div className="flex items-center gap-3 border-b border-border px-6 py-5">
              <DrawingTibebSeal className="h-10 w-10" />
              <div className="flex flex-col gap-1">
                <span className="font-display text-lg font-semibold text-ink">
                  {t.loading.verifyingSeal}
                </span>
                <LoomDiamondPulse size="sm" />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
              <Skeleton className="aspect-[4/3] w-full rounded-[var(--radius-md)] lg:col-span-5" />
              <div className="space-y-4 lg:col-span-7">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-7 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
                <div className="grid grid-cols-2 gap-4 pt-3">
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                  <Skeleton className="h-12 w-full" />
                </div>
              </div>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
            className="space-y-6"
          >
            {/* High-Trust Credential Sheet */}
            <section
              aria-label="Digital Authenticity Passport"
              className="overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface shadow-lg"
            >
              <PassportStatusBanner
                outcome={result.outcome}
                normalizedCode={result.certificateId ?? result.normalizedCode}
              />

              {result.certificate && result.certificateId && (
                <div className="grid grid-cols-1 items-start gap-8 p-5 sm:p-8 lg:grid-cols-12 lg:gap-12">
                  {/* Registered Photo Comparison */}
                  {result.product && (
                    <div className="flex flex-col gap-3 lg:col-span-5">
                      <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] bg-surface-muted">
                        <img
                          src={result.product.images[0]}
                          alt={localizeProduct(result.product, lang).title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="inline-flex items-start gap-1.5 text-xs leading-[18px] text-ink-muted">
                        <GitCompareArrows
                          className="mt-0.5 h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{t.passport.registeredPhotoCaption}</span>
                      </p>
                      <Link
                        to={`/products/${result.product.slug}`}
                        className="text-xs font-semibold text-primary hover:underline"
                      >
                        {t.passport.viewProductLink} →
                      </Link>
                    </div>
                  )}

                  {/* Provenance & Cryptographic Digest */}
                  <div
                    className={
                      result.product
                        ? 'flex flex-col gap-5 lg:col-span-7'
                        : 'flex flex-col gap-5 lg:col-span-12'
                    }
                  >
                    <div className="border-b border-border pb-4">
                      <span className="font-mono text-xs font-medium text-primary tabular-nums">
                        {result.certificateId}
                      </span>
                      {result.product && (
                        <>
                          <h2 className="mt-1 font-display text-2xl font-semibold leading-[30px] text-ink">
                            {localizeProduct(result.product, lang).title}
                          </h2>
                          <p className="mt-0.5 text-sm text-ink-muted">
                            {getSellerSlugForProduct(result.product) ? (
                              <Link
                                to={`/sellers/${getSellerSlugForProduct(result.product)}`}
                                className="font-semibold text-primary hover:underline"
                              >
                                {localizeProduct(result.product, lang).artisanGroup}
                              </Link>
                            ) : (
                              localizeProduct(result.product, lang).artisanGroup
                            )}{' '}
                            • {localizeProduct(result.product, lang).originRegion}
                          </p>
                        </>
                      )}
                    </div>

                    <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-b border-border pb-5">
                      <div>
                        <dt className="text-xs font-semibold text-ink-muted">
                          {t.passport.fields.productId}
                        </dt>
                        <dd className="mt-0.5 font-mono text-sm font-medium text-ink tabular-nums">
                          {result.certificate.productId}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-ink-muted">
                          {t.passport.fields.batchCode}
                        </dt>
                        <dd className="mt-0.5 font-mono text-sm font-medium text-ink tabular-nums">
                          {result.certificate.batchCode}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-ink-muted">
                          {t.passport.fields.issuedAt}
                        </dt>
                        <dd className="mt-0.5 font-mono text-sm font-medium text-ink tabular-nums">
                          {result.certificate.issuedAt}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs font-semibold text-ink-muted">
                          {t.passport.fields.issuer}
                        </dt>
                        <dd className="mt-0.5 text-sm font-medium text-ink">
                          {result.certificate.issuer}
                        </dd>
                      </div>
                      <div className="col-span-2">
                        <dt className="text-xs font-semibold text-ink-muted">
                          {t.passport.fields.verificationMode}
                        </dt>
                        <dd className="mt-0.5 text-sm font-medium text-ink">
                          {t.passport.modes[result.outcome]}
                        </dd>
                      </div>
                    </dl>

                    {result.computedSha256 && (
                      <DigestWell
                        outcome={result.outcome}
                        computedSha256={result.computedSha256}
                        providedSig={result.providedSig}
                        expectedShortHash={result.expectedShortHash}
                      />
                    )}

                    <DemoScanClaimCard
                      record={getRecord(result.certificateId)}
                      canClaim={
                        result.outcome === 'verified' ||
                        result.outcome === 'verified_no_sig'
                      }
                      onClaim={() => claimCertificate(result.certificateId!)}
                      onReset={() => resetCertificate(result.certificateId!)}
                    />
                  </div>
                </div>
              )}
            </section>

            <div className="flex flex-wrap items-center gap-3">
              <Button asChild className="rounded-[var(--radius-sm)]">
                <Link to="/verify">
                  <ScanLine className="h-4 w-4" aria-hidden="true" />
                  <span>{t.passport.scanAnother}</span>
                </Link>
              </Button>
              <Button asChild variant="outline">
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
