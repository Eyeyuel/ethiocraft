import { Info, Printer, ScanLine } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { QrPrintCard, type QrCardKind } from '@/components/qr/QrPrintCard';
import { Banner } from '@/components/ui/Banner';
import { Button } from '@/components/ui/Button';
import { useLanguage } from '@/i18n/LanguageContext';
import { getCertificateById, getFeaturedProducts, localizeProduct } from '@/lib/catalog';
import { getRuntimeBaseUrl } from '@/lib/qr';
import { buildVerifyPath, getShortHash } from '@/lib/verify';

export interface QrCardsPageProps {
  readonly className?: string;
}

interface CardSpec {
  readonly key: string;
  readonly kind: QrCardKind;
  readonly certificateId: string;
  readonly sku?: string;
  readonly title: string;
  readonly description?: string;
  readonly batchCode?: string;
  readonly verifyPath: string;
  readonly fileName: string;
}

export function QrCardsPage({ className }: QrCardsPageProps) {
  const { lang, t } = useLanguage();
  const baseUrl = useMemo(() => getRuntimeBaseUrl(), []);

  const cards = useMemo<CardSpec[]>(() => {
    const validCards: CardSpec[] = getFeaturedProducts().map((product) => {
      const cert = getCertificateById(product.certificateId);
      const shortHash = cert ? getShortHash(cert.payloadSha256) : undefined;
      const copy = localizeProduct(product, lang);
      return {
        key: product.certificateId,
        kind: 'valid',
        certificateId: product.certificateId,
        sku: product.id,
        title: copy.title,
        batchCode: cert?.batchCode,
        verifyPath: buildVerifyPath(product.certificateId, shortHash),
        fileName: `${product.certificateId}.png`,
      };
    });

    const tamperedPath = buildVerifyPath('CERT-ETTE-0001', '000000000000');
    const unknownPath = buildVerifyPath('FAKE-9999');

    return [
      ...validCards,
      {
        key: 'test-tampered',
        kind: 'tampered',
        certificateId: 'CERT-ETTE-0001',
        title: t.qrCards.testTamperedTitle,
        description: t.qrCards.testTamperedDesc,
        verifyPath: tamperedPath,
        fileName: 'TEST-TAMPERED-CERT-ETTE-0001.png',
      },
      {
        key: 'test-unknown',
        kind: 'unknown',
        certificateId: 'FAKE-9999',
        title: t.qrCards.testUnknownTitle,
        description: t.qrCards.testUnknownDesc,
        verifyPath: unknownPath,
        fileName: 'TEST-UNKNOWN-FAKE-9999.png',
      },
    ];
  }, [lang, t.qrCards.testTamperedDesc, t.qrCards.testTamperedTitle, t.qrCards.testUnknownDesc, t.qrCards.testUnknownTitle]);

  return (
    <div className={className}>
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
          className="no-print mb-8 flex flex-col justify-between gap-4 rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:flex-row sm:items-end sm:p-6"
        >
          <div className="max-w-2xl space-y-2">
            <h1 className="font-display text-[28px] font-semibold leading-[34px] tracking-[-0.5px] text-ink sm:text-[36px] sm:leading-[42px]">
              {t.qrCards.title}
            </h1>
            <p className="text-sm leading-[22px] text-ink-muted">{t.qrCards.subtitle}</p>
            <p className="font-mono text-xs text-ink-muted">
              {t.qrCards.runtimeOriginNote}{' '}
              <span className="font-semibold text-ink">{baseUrl}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button onClick={() => window.print()}>
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>{t.qrCards.printButton}</span>
            </Button>
            <Button asChild variant="secondary">
              <Link to="/verify">
                <ScanLine className="h-4 w-4" aria-hidden="true" />
                <span>{t.qrCards.openScanner}</span>
              </Link>
            </Button>
          </div>
        </motion.header>

        <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-2 print:gap-4">
          {cards.map((card) => (
            <QrPrintCard
              key={card.key}
              kind={card.kind}
              certificateId={card.certificateId}
              sku={card.sku}
              title={card.title}
              description={card.description}
              batchCode={card.batchCode}
              verifyPath={card.verifyPath}
              fullUrl={`${baseUrl}${card.verifyPath}`}
              fileName={card.fileName}
            />
          ))}
        </div>

        <Banner
          variant="neutral"
          icon={<Info className="h-4 w-4 text-primary" aria-hidden="true" />}
          title={t.qrCards.prepTitle}
          className="no-print mt-8"
        >
          {t.qrCards.prepBody}
        </Banner>
      </section>
    </div>
  );
}
