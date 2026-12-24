import { ArrowLeft, Globe, Moon, Package, QrCode, ShieldCheck, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { useOrders } from '@/hooks/useOrders';
import { useSellerStore } from '@/hooks/useSellerStore';
import { useLanguage } from '@/i18n/LanguageContext';
import { resetAllDemoData } from '@/lib/demoStore';
import { cn } from '@/lib/utils';
import { useTheme } from '@/theme/ThemeContext';

export interface AuthSplitShellProps {
  readonly mode: 'login' | 'signup';
  readonly children: ReactNode;
  readonly className?: string;
}

export function AuthSplitShell({
  mode,
  children,
  className,
}: AuthSplitShellProps) {
  const { lang, toggleLang, t } = useLanguage();
  const { resolvedTheme, toggleTheme } = useTheme();
  const { refreshFromStorage: refreshAuth } = useAuth();
  const { refreshFromStorage: refreshSellers } = useSellerStore();
  const { refreshFromStorage: refreshOrders } = useOrders();
  const navigate = useNavigate();
  const isLogin = mode === 'login';

  const handleResetDemo = () => {
    resetAllDemoData();
    refreshAuth();
    refreshSellers();
    refreshOrders();
    toast.success(t.auth.resetDoneToast);
    navigate('/');
  };

  return (
    <section
      className={cn(
        'grid w-full flex-1 grid-cols-1 lg:grid-cols-2',
        className,
      )}
    >
      {/* Left 50%: Edge-to-edge editorial loom panel scoped to dark tokens */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
        className="dark relative hidden min-h-[680px] flex-col justify-between overflow-hidden bg-bg p-10 text-ink lg:flex xl:p-14"
      >
        <img
          src="/images/hero_artisan_loom.jpg"
          alt={t.auth.editorialAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-bg/95 via-bg/70 to-bg/50"
        />

        <div className="relative z-10 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 rounded-[var(--radius-sm)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-primary text-primary-ink">
              <QrCode className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-display text-xl font-semibold text-ink">
              {t.brand.name}
            </span>
          </Link>

          <Link
            to="/catalog"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.auth.backToCatalog}</span>
          </Link>
        </div>

        <div className="relative z-10 flex max-w-lg flex-col gap-5">
          <h2 className="font-display text-[36px] font-semibold leading-[42px] tracking-[-0.5px] text-balance text-ink xl:text-[44px] xl:leading-[50px]">
            {isLogin ? t.auth.editorialLoginTitle : t.auth.editorialSignupTitle}
          </h2>
          {isLogin ? (
            <ul className="flex flex-col gap-3 text-base leading-6 text-ink">
              <li className="flex items-start gap-2.5">
                <Package
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{t.auth.editorialBullet1}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <QrCode
                  className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{t.auth.editorialBullet2}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-verified"
                  aria-hidden="true"
                />
                <span>{t.auth.editorialBullet3}</span>
              </li>
            </ul>
          ) : (
            <p className="text-base leading-[26px] text-ink/90">
              {t.footer.pilotNote}
            </p>
          )}
        </div>
      </motion.div>

      {/* Right 50%: Calm, borderless editorial form column */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
        className="flex flex-col justify-between bg-bg px-5 py-6 sm:px-10 lg:px-12 xl:px-16"
      >
        {/* Minimal top utility bar */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/"
              className="flex items-center gap-2 rounded-[var(--radius-sm)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-sm)] bg-primary text-primary-ink">
                <QrCode className="h-[18px] w-[18px]" aria-hidden="true" />
              </span>
              <span className="font-display text-lg font-semibold text-ink">
                {t.brand.name}
              </span>
            </Link>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Link
              to="/catalog"
              className="mr-1 text-xs font-semibold text-ink-muted hover:text-primary lg:hidden"
            >
              {t.nav.catalog}
            </Link>
            <button
              type="button"
              onClick={toggleLang}
              aria-label={t.lang.label}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[var(--radius-sm)] border border-border bg-surface px-2.5 text-xs font-semibold text-ink transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Globe className="hidden h-4 w-4 sm:block" aria-hidden="true" />
              <span className="sm:hidden">{lang === 'en' ? 'EN' : 'አማ'}</span>
              <span className="hidden sm:inline">{t.lang.toggleDesktop}</span>
            </button>
            <Button
              variant="icon"
              size="icon"
              onClick={toggleTheme}
              aria-label={t.theme.toggleAria}
              className="h-9 w-9"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="h-[18px] w-[18px] text-accent" aria-hidden="true" />
              ) : (
                <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>

        {/* Centered borderless form canvas */}
        <div
          className={cn(
            'mx-auto flex w-full flex-col gap-6 py-8',
            isLogin ? 'max-w-md' : 'max-w-lg',
          )}
        >
          {children}
        </div>

        {/* Minimal footer strip */}
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-xs text-ink-muted">
          <span>{t.auth.footerNote}</span>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline">{t.auth.demoAuthOnly}</span>
            <button
              type="button"
              onClick={handleResetDemo}
              className="cursor-pointer font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {t.nav.resetDemoData}
            </button>
          </div>
        </footer>
      </motion.div>
    </section>
  );
}
