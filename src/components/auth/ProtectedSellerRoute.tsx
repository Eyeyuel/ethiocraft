import { Store } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAuth } from '@/hooks/useAuth';
import { useLanguage } from '@/i18n/LanguageContext';

export interface ProtectedSellerRouteProps {
  readonly children: ReactNode;
}

export function ProtectedSellerRoute({ children }: ProtectedSellerRouteProps) {
  const { currentUser, isSeller, logout } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  if (!currentUser) {
    const next = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?next=${next}`} replace />;
  }

  if (!isSeller) {
    return (
      <div className="flex flex-1 flex-col">
        <SiteHeader />
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
          <EmptyState
            icon={<Store className="h-6 w-6" aria-hidden="true" />}
            title={t.auth.sellerGuardTitle}
            description={t.auth.sellerGuardBody}
            actions={
              <>
                <Button
                  onClick={() => {
                    logout();
                    navigate('/login?next=/seller');
                  }}
                >
                  {t.auth.sellerGuardSwitchCta}
                </Button>
                <Button asChild variant="secondary">
                  <Link to="/catalog">{t.auth.sellerGuardCatalogCta}</Link>
                </Button>
              </>
            }
          />
        </div>
        <SiteFooter />
      </div>
    );
  }

  return <>{children}</>;
}
