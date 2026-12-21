import { motion } from 'motion/react';
import { Route, Routes, useParams, useSearchParams } from 'react-router-dom';

import { DemoBanner, SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { useLanguage } from '@/i18n/LanguageContext';
import { LandingPage } from '@/pages/LandingPage';

export interface PlaceholderRouteProps {
  readonly title: string;
  readonly description: string;
}

function PlaceholderRoute({ title, description }: PlaceholderRouteProps) {
  const { code, slug } = useParams();
  const [searchParams] = useSearchParams();
  const sig = searchParams.get('sig');

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="rounded-[var(--radius-lg)] border border-border bg-surface p-8"
      >
        <p className="font-mono text-xs tracking-wider text-primary uppercase">
          Route Placeholder
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-ink-muted">{description}</p>
        {(code || slug) && (
          <div className="mt-4 rounded-[var(--radius-sm)] border border-border bg-surface-muted p-4 font-mono text-sm">
            {slug && <div>slug: {slug}</div>}
            {code && <div>code: {code}</div>}
            {sig && <div>sig: {sig}</div>}
          </div>
        )}
      </motion.section>
    </div>
  );
}

export default function App() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-dvh flex-col bg-bg text-ink selection:bg-primary selection:text-primary-ink">
      <DemoBanner />
      <SiteHeader />

      <main id="top" className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/catalog"
            element={
              <PlaceholderRoute title={t.nav.catalog} description={t.routes.catalog} />
            }
          />
          <Route
            path="/products/:slug"
            element={
              <PlaceholderRoute
                title="Product Detail"
                description={t.routes.productDetail}
              />
            }
          />
          <Route
            path="/cart"
            element={<PlaceholderRoute title={t.nav.cart} description={t.routes.cart} />}
          />
          <Route
            path="/verify"
            element={
              <PlaceholderRoute title={t.nav.verify} description={t.routes.verify} />
            }
          />
          <Route
            path="/verify/:code"
            element={
              <PlaceholderRoute title={t.routes.passport} description={t.routes.passport} />
            }
          />
          <Route
            path="/qr-cards"
            element={
              <PlaceholderRoute title={t.nav.qrCards} description={t.routes.qrCards} />
            }
          />
          <Route
            path="*"
            element={<PlaceholderRoute title="404" description={t.routes.notFound} />}
          />
        </Routes>
      </main>

      <SiteFooter />
    </div>
  );
}
