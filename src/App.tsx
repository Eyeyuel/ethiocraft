import { Compass } from 'lucide-react';
import { Link, Route, Routes } from 'react-router-dom';

import { DemoBanner, SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { DemoInquiryModal } from '@/components/cart/DemoInquiryModal';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { useLanguage } from '@/i18n/LanguageContext';
import { CartPage } from '@/pages/CartPage';
import { CatalogPage } from '@/pages/CatalogPage';
import { LandingPage } from '@/pages/LandingPage';
import { PassportPage } from '@/pages/PassportPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import { QrCardsPage } from '@/pages/QrCardsPage';
import { VerifyPage } from '@/pages/VerifyPage';

export default function App() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-dvh flex-col bg-bg text-ink selection:bg-primary selection:text-primary-ink">
      <DemoBanner />
      <SiteHeader />

      <main id="top" className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/verify" element={<VerifyPage />} />
          <Route path="/verify/:code" element={<PassportPage />} />
          <Route path="/qr-cards" element={<QrCardsPage />} />
          <Route
            path="*"
            element={
              <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
                <EmptyState
                  icon={<Compass className="h-6 w-6" aria-hidden="true" />}
                  title={t.routes.notFound}
                  description={t.catalog.emptyBody}
                  actions={
                    <>
                      <Button asChild>
                        <Link to="/">{t.nav.home}</Link>
                      </Button>
                      <Button asChild variant="secondary">
                        <Link to="/catalog">{t.nav.catalog}</Link>
                      </Button>
                    </>
                  }
                />
              </div>
            }
          />
        </Routes>
      </main>

      <SiteFooter />
      <CartDrawer />
      <DemoInquiryModal />
    </div>
  );
}
