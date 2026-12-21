import {
  CheckCircle2,
  Globe,
  Moon,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Sun,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Link, Route, Routes, useParams, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';

import certificatesData from '@/data/certificates.json';
import productsData from '@/data/products.json';
import { useLanguage } from '@/i18n/LanguageContext';
import { getShortHash, verifyCode } from '@/lib/verify';
import { useTheme } from '@/theme/ThemeContext';
import type { CertificateRegistry, Product, VerificationResult } from '@/types/manifest';

const sampleProduct = (productsData as Product[])[0];
const sampleCertificates = certificatesData as CertificateRegistry;
const sampleCert = sampleProduct ? sampleCertificates[sampleProduct.certificateId] : undefined;

function PlaceholderRoute({ title, description }: { title: string; description: string }) {
  const { code } = useParams();
  const [searchParams] = useSearchParams();
  const sig = searchParams.get('sig');

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rounded-[var(--radius-lg)] border border-border bg-surface p-8 shadow-xs"
    >
      <p className="font-mono text-xs tracking-wider text-primary uppercase">
        Route Placeholder
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink">{title}</h1>
      <p className="mt-2 max-w-2xl text-ink-muted">{description}</p>
      {code && (
        <div className="mt-4 rounded-[var(--radius-sm)] border border-border bg-surface-muted p-4 font-mono text-sm">
          <div>code: {code}</div>
          {sig && <div>sig: {sig}</div>}
        </div>
      )}
    </motion.section>
  );
}

function SetupHome() {
  const { lang, t } = useLanguage();
  const [checkResult, setCheckResult] = useState<VerificationResult | null>(null);

  const handleSampleCheck = async () => {
    if (!sampleProduct || !sampleCert) return;
    const shortHash = getShortHash(sampleCert.payloadSha256);
    const result = await verifyCode(sampleProduct.certificateId, shortHash);
    setCheckResult(result);
    toast.success(t.verifyStatus[result.outcome], {
      description: `${result.certificateId ?? result.normalizedCode}`,
    });
  };

  const routes = [
    { path: '/', label: t.routes.home },
    { path: '/catalog', label: t.routes.catalog },
    { path: '/products/handwoven-shemma-shawl-gondar', label: t.routes.productDetail },
    { path: '/cart', label: t.routes.cart },
    { path: '/verify', label: t.routes.verify },
    {
      path: sampleCert
        ? `/verify/${sampleProduct.certificateId}?sig=${getShortHash(sampleCert.payloadSha256)}`
        : '/verify/CERT-ETTE-0001',
      label: t.routes.passport,
    },
    { path: '/qr-cards', label: t.routes.qrCards },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="space-y-8"
    >
      <section className="rounded-[var(--radius-lg)] border border-border bg-surface p-8 shadow-xs sm:p-10">
        <span className="inline-flex items-center gap-2 rounded-full border border-verified/25 bg-verified-soft px-3 py-1 text-xs font-medium text-verified">
          <CheckCircle2 className="h-3.5 w-3.5" />
          {t.setup.badge}
        </span>

        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          {t.setup.title}
        </h1>
        <p className="mt-3 max-w-2xl text-base text-ink-muted">{t.setup.description}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleSampleCheck}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[var(--radius-md)] bg-primary px-4 py-2.5 text-sm font-medium text-primary-ink transition-colors hover:bg-primary-hover"
          >
            <ShieldCheck className="h-4 w-4" />
            {t.setup.sampleCheckLabel}
          </button>

          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface-muted px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-primary/40"
          >
            <ShoppingBag className="h-4 w-4" />
            {t.setup.browseCatalog}
          </Link>

          <button
            type="button"
            onClick={() => toast(t.setup.toastMessage)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-[var(--radius-md)] border border-border px-4 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
          >
            {t.setup.testToast}
          </button>
        </div>

        {checkResult && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 rounded-[var(--radius-md)] border border-verified/30 bg-verified-soft p-4 font-mono text-xs text-ink"
          >
            <div className="font-semibold text-verified">
              {t.verifyStatus[checkResult.outcome]}
            </div>
            <div className="mt-1 break-all text-ink-muted">
              SHA-256: {checkResult.computedSha256}
            </div>
          </motion.div>
        )}
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6">
          <h2 className="font-display text-xl font-semibold text-ink">
            {t.setup.routesHeading}
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {routes.map((route) => (
              <li key={route.path}>
                <Link
                  to={route.path}
                  className="flex items-baseline justify-between gap-4 rounded-[var(--radius-sm)] px-2 py-1.5 transition-colors hover:bg-surface-muted"
                >
                  <span className="truncate font-mono text-xs text-primary">{route.path}</span>
                  <span className="shrink-0 text-right text-ink-muted">{route.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6">
          <h2 className="font-display text-xl font-semibold text-ink">
            {t.setup.manifestHeading}
          </h2>
          {sampleProduct && sampleCert && (
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">SKU</dt>
                <dd className="font-mono text-xs">{sampleProduct.id}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Item</dt>
                <dd className="text-right font-medium">
                  {lang === 'am' && sampleProduct.titleAm
                    ? sampleProduct.titleAm
                    : sampleProduct.title}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Certificate</dt>
                <dd className="font-mono text-xs">{sampleProduct.certificateId}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-ink-muted">Batch</dt>
                <dd className="font-mono text-xs">{sampleCert.batchCode}</dd>
              </div>
              <div className="pt-2">
                <dt className="text-xs text-ink-muted">payloadSha256</dt>
                <dd className="mt-1 break-all rounded-[var(--radius-sm)] bg-surface-muted p-2 font-mono text-[11px] text-ink-muted">
                  {sampleCert.payloadSha256}
                </dd>
              </div>
            </dl>
          )}
        </div>
      </section>
    </motion.div>
  );
}

export default function App() {
  const { lang, toggleLang, t } = useLanguage();
  const { resolvedTheme, toggleTheme } = useTheme();

  return (
    <div className="flex min-h-dvh flex-col bg-bg text-ink">
      <div className="no-print border-b border-border bg-accent-soft px-4 py-1.5 text-center text-xs text-ink">
        <span className="font-semibold">{t.demoBanner.label}</span>
        <span className="mx-2 opacity-50">•</span>
        <span className="text-ink-muted">{t.demoBanner.note}</span>
      </div>

      <header className="no-print sticky top-0 z-30 border-b border-border bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)] bg-primary text-primary-ink">
              <QrCode className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-semibold text-ink">
                {t.brand.name}
              </span>
              <span className="block text-[11px] text-ink-muted">{t.brand.subtitle}</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-5 text-sm font-medium text-ink-muted md:flex">
            <Link to="/catalog" className="transition-colors hover:text-ink">
              {t.nav.catalog}
            </Link>
            <Link to="/verify" className="transition-colors hover:text-ink">
              {t.nav.verify}
            </Link>
            <Link to="/qr-cards" className="transition-colors hover:text-ink">
              {t.nav.qrCards}
            </Link>
            <Link to="/cart" className="transition-colors hover:text-ink">
              {t.nav.cart}
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--radius-sm)] border border-border bg-surface px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-primary/40"
              aria-label={t.lang.label}
            >
              <Globe className="h-3.5 w-3.5 text-primary" />
              {lang === 'en' ? 'አማ' : 'EN'}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border border-border bg-surface text-ink transition-colors hover:border-primary/40"
              aria-label={t.theme.toggleAria}
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="h-4 w-4 text-accent" />
              ) : (
                <Moon className="h-4 w-4 text-ink-muted" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6">
        <Routes>
          <Route path="/" element={<SetupHome />} />
          <Route
            path="/catalog"
            element={<PlaceholderRoute title={t.nav.catalog} description={t.routes.catalog} />}
          />
          <Route
            path="/products/:slug"
            element={
              <PlaceholderRoute title="Product Detail" description={t.routes.productDetail} />
            }
          />
          <Route
            path="/cart"
            element={<PlaceholderRoute title={t.nav.cart} description={t.routes.cart} />}
          />
          <Route
            path="/verify"
            element={<PlaceholderRoute title={t.nav.verify} description={t.routes.verify} />}
          />
          <Route
            path="/verify/:code"
            element={
              <PlaceholderRoute title={t.routes.passport} description={t.routes.passport} />
            }
          />
          <Route
            path="/qr-cards"
            element={<PlaceholderRoute title={t.nav.qrCards} description={t.routes.qrCards} />}
          />
          <Route
            path="*"
            element={<PlaceholderRoute title="404" description={t.routes.notFound} />}
          />
        </Routes>
      </main>

      <footer className="no-print border-t border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-6 text-xs text-ink-muted sm:px-6">
          <div className="font-semibold text-ink">
            {t.footer.pilotTitle} — {t.brand.partner}
          </div>
          <p className="mt-1 max-w-3xl leading-relaxed">{t.footer.pilotNote}</p>
        </div>
      </footer>
    </div>
  );
}
