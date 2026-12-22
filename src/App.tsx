import { Compass, LayoutDashboard } from 'lucide-react';
import { Suspense, lazy } from 'react';
import { Link, Route, Routes } from 'react-router-dom';

import { DemoBanner, SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { ProtectedSellerRoute } from '@/components/auth/ProtectedSellerRoute';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { DemoInquiryModal } from '@/components/cart/DemoInquiryModal';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Skeleton } from '@/components/ui/Skeleton';
import { useLanguage } from '@/i18n/LanguageContext';
import { LandingPage } from '@/pages/LandingPage';

const CatalogPage = lazy(() =>
  import('@/pages/CatalogPage').then((m) => ({ default: m.CatalogPage })),
);
const ProductDetailPage = lazy(() =>
  import('@/pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage })),
);
const CartPage = lazy(() =>
  import('@/pages/CartPage').then((m) => ({ default: m.CartPage })),
);
const VerifyPage = lazy(() =>
  import('@/pages/VerifyPage').then((m) => ({ default: m.VerifyPage })),
);
const PassportPage = lazy(() =>
  import('@/pages/PassportPage').then((m) => ({ default: m.PassportPage })),
);
const QrCardsPage = lazy(() =>
  import('@/pages/QrCardsPage').then((m) => ({ default: m.QrCardsPage })),
);
const LoginPage = lazy(() =>
  import('@/pages/LoginPage').then((m) => ({ default: m.LoginPage })),
);
const SignupPage = lazy(() =>
  import('@/pages/SignupPage').then((m) => ({ default: m.SignupPage })),
);
const SellerStorefrontPage = lazy(() =>
  import('@/pages/SellerStorefrontPage').then((m) => ({
    default: m.SellerStorefrontPage,
  })),
);

function RouteFallback() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6" aria-busy="true">
      <Skeleton className="h-10 w-64" />
      <Skeleton className="h-64 w-full rounded-[var(--radius-lg)]" />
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
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/products/:slug" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/verify" element={<VerifyPage />} />
            <Route path="/verify/:code" element={<PassportPage />} />
            <Route path="/qr-cards" element={<QrCardsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/sellers/:slug" element={<SellerStorefrontPage />} />
            <Route
              path="/seller"
              element={
                <ProtectedSellerRoute>
                  <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
                    <EmptyState
                      icon={<LayoutDashboard className="h-6 w-6 text-primary" aria-hidden="true" />}
                      title={t.auth.phaseEPreviewTitle}
                      description={t.auth.phaseEPreviewBody}
                      actions={
                        <>
                          <Button asChild>
                            <Link to="/catalog">{t.nav.catalog}</Link>
                          </Button>
                          <Button asChild variant="secondary">
                            <Link to="/verify">{t.auth.phaseEPreviewVerifyCta}</Link>
                          </Button>
                        </>
                      }
                    />
                  </div>
                </ProtectedSellerRoute>
              }
            />
            <Route
              path="*"
              element={
                <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
                  <EmptyState
                    icon={<Compass className="h-6 w-6" aria-hidden="true" />}
                    title={t.routes.notFound}
                    description={t.routes.notFoundBody}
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
        </Suspense>
      </main>

      <SiteFooter />
      <CartDrawer />
      <DemoInquiryModal />
    </div>
  );
}
