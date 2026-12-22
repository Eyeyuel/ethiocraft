import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { FlaskConical, Globe, Menu, Moon, QrCode, ShoppingBag, Sun } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/hooks/useCart';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';
import { useTheme } from '@/theme/ThemeContext';

export interface DemoBannerProps {
  readonly className?: string;
}

export function DemoBanner({ className }: DemoBannerProps) {
  const { t } = useLanguage();
  return (
    <div
      role="region"
      aria-label={t.demoBanner.label}
      className={cn(
        'no-print flex w-full items-center justify-center gap-2 border-b border-border bg-accent-soft px-4 py-1.5 text-center text-on-accent-soft sm:py-2',
        className,
      )}
    >
      <FlaskConical className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
      <p className="text-xs font-semibold leading-4 tracking-[0.25px]">
        <span className="sm:hidden">
          {t.demoBanner.label} ({t.demoBanner.shortNote})
        </span>
        <span className="hidden sm:inline">
          {t.demoBanner.label} — {t.demoBanner.note}
        </span>
      </p>
    </div>
  );
}

export interface SiteHeaderProps {
  readonly className?: string;
}

export function SiteHeader({ className }: SiteHeaderProps) {
  const { lang, toggleLang, t } = useLanguage();
  const { resolvedTheme, toggleTheme } = useTheme();
  const { totalCount, openDrawer } = useCart();
  const { pathname } = useLocation();

  const navItems = [
    { to: '/catalog', label: t.nav.catalog, active: pathname.startsWith('/catalog') || pathname.startsWith('/products') },
    { to: '/verify', label: t.nav.verify, active: pathname.startsWith('/verify') },
    { to: '/qr-cards', label: t.nav.qrCards, active: pathname.startsWith('/qr-cards') },
  ];

  const mobileNavItems = [
    { to: '/', label: t.nav.home, active: pathname === '/' },
    ...navItems,
    { to: '/cart', label: t.nav.cart, active: pathname.startsWith('/cart') },
  ];

  return (
    <header
      className={cn(
        'no-print sticky top-0 z-40 w-full border-b border-border bg-surface/90 backdrop-blur-md',
        className,
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 sm:h-16 sm:gap-6 sm:px-6">
        <Link
          to="/"
          className="flex items-center gap-2 rounded-[var(--radius-sm)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:gap-2.5"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-primary text-primary-ink sm:h-9 sm:w-9">
            <QrCode className="h-[18px] w-[18px] sm:h-5 sm:w-5" aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-semibold text-ink sm:text-xl">
              {t.brand.name}
            </span>
            <span className="hidden text-[11px] font-semibold tracking-[0.2px] text-ink-muted sm:mt-0.5 sm:block">
              {t.brand.subtitle}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                'text-sm font-semibold transition-colors duration-[120ms] ease-out hover:text-primary',
                item.active ? 'text-primary' : 'text-ink-muted',
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.lang.label}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--radius-sm)] border border-border bg-surface-muted px-2.5 text-xs font-semibold text-ink transition-colors duration-[120ms] ease-out hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:h-9"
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
            className="h-8 w-8 sm:h-9 sm:w-9"
          >
            {resolvedTheme === 'dark' ? (
              <Sun className="h-[18px] w-[18px] text-accent" aria-hidden="true" />
            ) : (
              <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </Button>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`${t.nav.openBagAria} (${totalCount})`}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--radius-sm)] border border-border bg-surface px-2.5 text-xs font-semibold text-ink transition-colors duration-[120ms] ease-out hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:h-9 sm:px-3"
          >
            <ShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
            <span className="hidden sm:inline">{t.nav.cart}</span>
            <Badge variant="numeric" ariaHidden>
              {totalCount}
            </Badge>
          </button>

          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <Button
                variant="icon"
                size="icon"
                aria-label={t.nav.menuAria}
                className="h-8 w-8 sm:h-9 sm:w-9 md:hidden"
              >
                <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
              </Button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="end"
                sideOffset={8}
                className="z-50 min-w-48 rounded-[var(--radius-md)] border border-border bg-surface p-1.5 shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
              >
                {mobileNavItems.map((item) => (
                  <DropdownMenu.Item key={item.to} asChild>
                    <Link
                      to={item.to}
                      className={cn(
                        'flex w-full items-center rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold outline-none transition-colors hover:bg-surface-muted focus:bg-surface-muted',
                        item.active ? 'bg-surface-muted text-primary' : 'text-ink',
                      )}
                    >
                      {item.label}
                    </Link>
                  </DropdownMenu.Item>
                ))}
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </div>
    </header>
  );
}

export interface SiteFooterProps {
  readonly className?: string;
}

export function SiteFooter({ className }: SiteFooterProps) {
  const { t } = useLanguage();
  return (
    <footer
      className={cn(
        'no-print border-t border-border bg-surface py-6 sm:py-8',
        className,
      )}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:px-6 md:flex-row md:gap-6">
        <div className="flex max-w-xl flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-base font-semibold text-ink sm:text-xl">
              <span className="sm:hidden">
                {t.brand.name} • {t.brand.partner}
              </span>
              <span className="hidden sm:inline">
                {t.brand.name} {t.brand.subtitle}
              </span>
            </span>
            <span className="hidden font-mono text-xs font-medium text-ink-muted sm:inline">
              {t.brand.version}
            </span>
          </div>
          <p className="text-sm leading-[22px] text-ink-muted">
            <strong className="font-semibold text-ink">{t.footer.pilotTitle}</strong>{' '}
            <span className="sm:hidden">{t.footer.pilotNoteShort}</span>
            <span className="hidden sm:inline">{t.footer.pilotNote}</span>
          </p>
        </div>

        <div className="hidden flex-col gap-1 md:flex md:items-end">
          <span className="text-xs font-semibold text-ink">{t.brand.partner}</span>
          <span className="text-sm text-ink-muted">{t.footer.registryNote}</span>
        </div>
      </div>
    </footer>
  );
}
