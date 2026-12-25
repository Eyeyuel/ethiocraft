import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import {
  ChevronDown,
  FlaskConical,
  Globe,
  LayoutDashboard,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  Menu,
  Moon,
  QrCode,
  RotateCcw,
  ShoppingBag,
  Store,
  Sun,
  UserPlus,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { useOrders } from '@/hooks/useOrders';
import { useSellerStore } from '@/hooks/useSellerStore';
import { useLanguage } from '@/i18n/LanguageContext';
import { resetAllDemoData } from '@/lib/demoStore';
import { cn } from '@/lib/utils';
import { useTheme } from '@/theme/ThemeContext';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'EC';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
}

function getShortName(name: string): string {
  const first = name.trim().split(/\s+/)[0];
  return first || name;
}

function useResetDemoAction() {
  const { refreshFromStorage: refreshAuth } = useAuth();
  const { refreshFromStorage: refreshSellers } = useSellerStore();
  const { refreshFromStorage: refreshOrders } = useOrders();
  const { t } = useLanguage();
  const navigate = useNavigate();

  return () => {
    resetAllDemoData();
    refreshAuth();
    refreshSellers();
    refreshOrders();
    toast.success(t.auth.resetDoneToast);
    navigate('/');
  };
}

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
        'no-print flex w-full items-center justify-center gap-2 border-b border-border bg-accent-soft px-4 py-1.5 text-center text-on-accent-soft',
        className,
      )}
    >
      <FlaskConical className="h-[15px] w-[15px] shrink-0" aria-hidden="true" />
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
  const { currentUser, isSeller, logout } = useAuth();
  const handleResetDemo = useResetDemoAction();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const navItems = [
    {
      to: '/catalog',
      label: t.nav.catalog,
      active: pathname.startsWith('/catalog') || pathname.startsWith('/products'),
    },
    { to: '/verify', label: t.nav.verify, active: pathname.startsWith('/verify') },
    { to: '/qr-cards', label: t.nav.qrCards, active: pathname.startsWith('/qr-cards') },
  ];

  const mobileNavItems = [
    { to: '/', label: t.nav.home, active: pathname === '/' },
    ...navItems,
    { to: '/cart', label: t.nav.cart, active: pathname.startsWith('/cart') },
  ];

  const handleSignOut = () => {
    logout();
    toast.success(t.auth.signedOutToast);
    navigate('/');
  };

  return (
    <header
      className={cn(
        'no-print sticky top-0 z-40 w-full border-b border-border bg-bg/90 backdrop-blur-md',
        className,
      )}
    >
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-4 sm:h-16 sm:gap-6 sm:px-6 lg:px-8">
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

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                'border-b-2 py-1 text-sm font-semibold transition-colors duration-[120ms] ease-out hover:text-primary',
                item.active
                  ? 'border-primary text-primary'
                  : 'border-transparent text-ink-muted',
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
            <motion.span
              key={totalCount}
              initial={{ scale: 0.72 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 520, damping: 24 }}
              className="inline-flex"
            >
              <Badge variant="numeric" ariaHidden>
                {totalCount}
              </Badge>
            </motion.span>
          </button>

          {/* Desktop / Tablet Auth Action or Account Menu */}
          {currentUser ? (
            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button
                  type="button"
                  aria-label={t.nav.accountMenuAria}
                  className="hidden h-9 cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] border border-border bg-surface px-2 text-xs font-semibold text-ink transition-colors duration-[120ms] hover:border-primary hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:inline-flex"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-semibold text-primary-ink">
                    {getInitials(currentUser.fullName)}
                  </span>
                  <span className="max-w-24 truncate">
                    {getShortName(currentUser.fullName)}
                  </span>
                  <ChevronDown
                    className="h-3.5 w-3.5 shrink-0 text-ink-muted"
                    aria-hidden="true"
                  />
                </button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  align="end"
                  sideOffset={8}
                  data-slot="dropdown-menu-content"
                  className="z-50 min-w-60 origin-(--radix-dropdown-menu-content-transform-origin) rounded-[var(--radius-md)] border border-border bg-surface p-1.5 shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=open]:duration-200 data-[state=open]:animation-duration-200 data-[state=closed]:duration-150 data-[state=closed]:animation-duration-150"
                >
                  <div className="flex flex-col gap-1 px-3 py-2">
                    <span className="truncate text-sm font-semibold text-ink">
                      {currentUser.fullName}
                    </span>
                    <span className="truncate font-mono text-xs text-ink-muted">
                      {currentUser.email}
                    </span>
                    <div className="mt-1">
                      <Badge variant={isSeller ? 'verifiedCompact' : 'demo'}>
                        {isSeller
                          ? t.auth.sellerRoleBadge
                          : t.auth.buyerRoleBadge}
                      </Badge>
                    </div>
                  </div>
                  <DropdownMenu.Separator className="my-1 h-px bg-border" />
                  {isSeller && (
                    <>
                      <DropdownMenu.Item asChild>
                        <Link
                          to="/seller"
                          className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-ink outline-none transition-colors hover:bg-surface-muted focus:bg-surface-muted"
                        >
                          <LayoutDashboard
                            className="h-4 w-4 text-primary"
                            aria-hidden="true"
                          />
                          <span>{t.nav.sellerDashboard}</span>
                        </Link>
                      </DropdownMenu.Item>
                      {currentUser.sellerSlug && (
                        <DropdownMenu.Item asChild>
                          <Link
                            to={`/sellers/${currentUser.sellerSlug}`}
                            className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-ink outline-none transition-colors hover:bg-surface-muted focus:bg-surface-muted"
                          >
                            <Store
                              className="h-4 w-4 text-ink-muted"
                              aria-hidden="true"
                            />
                            <span>{t.nav.myStorefront}</span>
                          </Link>
                        </DropdownMenu.Item>
                      )}
                      <DropdownMenu.Separator className="my-1 h-px bg-border" />
                    </>
                  )}
                  <DropdownMenu.Item
                    onSelect={handleResetDemo}
                    className="flex w-full cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-ink outline-none transition-colors hover:bg-surface-muted focus:bg-surface-muted"
                  >
                    <RotateCcw
                      className="h-4 w-4 text-ink-muted"
                      aria-hidden="true"
                    />
                    <span>{t.nav.resetDemoData}</span>
                  </DropdownMenu.Item>
                  <DropdownMenu.Item
                    onSelect={handleSignOut}
                    className="flex w-full cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-danger outline-none transition-colors hover:bg-danger-soft focus:bg-danger-soft"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    <span>{t.nav.signOut}</span>
                  </DropdownMenu.Item>
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          ) : (
            <Button
              asChild
              variant={pathname === '/login' ? 'primary' : 'secondary'}
              size="sm"
              className="hidden h-9 md:inline-flex"
            >
              <Link to="/login">
                <LogIn className="h-4 w-4" aria-hidden="true" />
                <span>{t.nav.signIn}</span>
              </Link>
            </Button>
          )}

          {/* Mobile Navigation & Account Menu */}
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
                data-slot="dropdown-menu-content"
                className="z-50 min-w-56 origin-(--radix-dropdown-menu-content-transform-origin) rounded-[var(--radius-md)] border border-border bg-surface p-1.5 shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=open]:duration-200 data-[state=open]:animation-duration-200 data-[state=closed]:duration-150 data-[state=closed]:animation-duration-150"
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
                <DropdownMenu.Separator className="my-1 h-px bg-border" />
                {currentUser ? (
                  <>
                    <div className="flex flex-col gap-0.5 px-3 py-1.5">
                      <span className="truncate text-xs font-semibold text-ink">
                        {currentUser.fullName}
                      </span>
                      <span className="truncate font-mono text-[11px] text-ink-muted">
                        {currentUser.email}
                      </span>
                    </div>
                    {isSeller && (
                      <>
                        <DropdownMenu.Item asChild>
                          <Link
                            to="/seller"
                            className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-ink outline-none transition-colors hover:bg-surface-muted focus:bg-surface-muted"
                          >
                            <LayoutDashboard
                              className="h-4 w-4 text-primary"
                              aria-hidden="true"
                            />
                            <span>{t.nav.sellerDashboard}</span>
                          </Link>
                        </DropdownMenu.Item>
                        {currentUser.sellerSlug && (
                          <DropdownMenu.Item asChild>
                            <Link
                              to={`/sellers/${currentUser.sellerSlug}`}
                              className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-ink outline-none transition-colors hover:bg-surface-muted focus:bg-surface-muted"
                            >
                              <Store
                                className="h-4 w-4 text-ink-muted"
                                aria-hidden="true"
                              />
                              <span>{t.nav.myStorefront}</span>
                            </Link>
                          </DropdownMenu.Item>
                        )}
                      </>
                    )}
                    <DropdownMenu.Item
                      onSelect={handleResetDemo}
                      className="flex w-full cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-ink outline-none transition-colors hover:bg-surface-muted focus:bg-surface-muted"
                    >
                      <RotateCcw
                        className="h-4 w-4 text-ink-muted"
                        aria-hidden="true"
                      />
                      <span>{t.nav.resetDemoData}</span>
                    </DropdownMenu.Item>
                    <DropdownMenu.Item
                      onSelect={handleSignOut}
                      className="flex w-full cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-danger outline-none transition-colors hover:bg-danger-soft focus:bg-danger-soft"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      <span>{t.nav.signOut}</span>
                    </DropdownMenu.Item>
                  </>
                ) : (
                  <>
                    <DropdownMenu.Item asChild>
                      <Link
                        to="/login"
                        className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-primary outline-none transition-colors hover:bg-surface-muted focus:bg-surface-muted"
                      >
                        <LogIn className="h-4 w-4" aria-hidden="true" />
                        <span>{t.nav.signIn}</span>
                      </Link>
                    </DropdownMenu.Item>
                    <DropdownMenu.Item asChild>
                      <Link
                        to="/signup"
                        className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-ink outline-none transition-colors hover:bg-surface-muted focus:bg-surface-muted"
                      >
                        <UserPlus
                          className="h-4 w-4 text-ink-muted"
                          aria-hidden="true"
                        />
                        <span>{t.nav.signUp}</span>
                      </Link>
                    </DropdownMenu.Item>
                  </>
                )}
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

const FOOTER_SOCIALS = [
  {
    name: 'Instagram',
    href: '#instagram',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: '#facebook',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: '#x',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
        <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: '#linkedin',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
] as const;

export function SiteFooter({ className }: SiteFooterProps) {
  const { t } = useLanguage();
  const handleResetDemo = useResetDemoAction();

  const linkClass =
    'text-sm text-ink-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-xs';

  return (
    <footer
      className={cn(
        'no-print border-t border-border bg-surface',
        className,
      )}
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-16">
        {/* Col 1 (4 cols): Brand, Mission & Socials */}
        <div className="flex flex-col gap-4 sm:col-span-2 lg:col-span-4">
          <Link to="/" className="inline-flex self-start items-center gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-primary text-primary-ink">
              <QrCode className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-semibold text-ink">
              {t.brand.name} {t.brand.subtitle}
            </span>
          </Link>

          <p className="max-w-sm text-sm leading-[22px] text-ink-muted">
            {t.footer.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {FOOTER_SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                aria-label={`${t.footer.socialAriaPrefix} ${social.name}`}
                onClick={(e) => e.preventDefault()}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg text-ink-muted transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {social.icon}
              </a>
            ))}
            <a
              href={`mailto:${t.footer.contactEmail}`}
              aria-label={`${t.footer.socialAriaPrefix} Email`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-bg text-ink-muted transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Col 2 (2 cols): Marketplace */}
        <nav
          aria-label={t.footer.colMarketplace}
          className="flex flex-col gap-3 lg:col-span-2"
        >
          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink">
            {t.footer.colMarketplace}
          </h3>
          <ul className="flex flex-col gap-2">
            <li>
              <Link to="/catalog" className={linkClass}>
                {t.footer.allCrafts}
              </Link>
            </li>
            <li>
              <Link to="/catalog?category=Textiles" className={linkClass}>
                {t.disciplines.names.textiles}
              </Link>
            </li>
            <li>
              <Link to="/catalog?category=Pottery" className={linkClass}>
                {t.disciplines.names.pottery}
              </Link>
            </li>
            <li>
              <Link to="/catalog?category=Metalwork" className={linkClass}>
                {t.disciplines.names.metalwork}
              </Link>
            </li>
            <li>
              <Link to="/catalog?category=Basketry" className={linkClass}>
                {t.disciplines.names.basketry}
              </Link>
            </li>
          </ul>
        </nav>

        {/* Col 3 (3 cols): Authenticity & Sellers */}
        <nav
          aria-label={t.footer.colAuthenticity}
          className="flex flex-col gap-3 lg:col-span-3"
        >
          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink">
            {t.footer.colAuthenticity}
          </h3>
          <ul className="flex flex-col gap-2">
            <li>
              <Link to="/verify" className={linkClass}>
                {t.footer.verifyCraft}
              </Link>
            </li>
            <li>
              <Link to="/qr-cards" className={linkClass}>
                {t.footer.qrCards}
              </Link>
            </li>
            <li>
              <Link to="/seller" className={linkClass}>
                {t.footer.sellerDashboard}
              </Link>
            </li>
            <li>
              <Link to="/signup" className={linkClass}>
                {t.footer.becomeSeller}
              </Link>
            </li>
            <li>
              <Link to="/login" className={linkClass}>
                {t.footer.signIn}
              </Link>
            </li>
          </ul>
        </nav>

        {/* Col 4 (3 cols): Partner & Contact */}
        <div className="flex flex-col gap-3 lg:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink">
            {t.footer.colPartner}
          </h3>
          <div className="flex flex-col gap-2 text-sm text-ink-muted">
            <span className="font-semibold text-ink">{t.brand.partner}</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <span>{t.footer.location}</span>
            </span>
            <a
              href={`mailto:${t.footer.contactEmail}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              <span>{t.footer.contactEmail}</span>
            </a>
            <Link
              to="/verify"
              className="mt-1 inline-flex self-start items-center gap-1 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>{t.footer.verifyLink} →</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-3 px-4 py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <span>{t.footer.copyright}</span>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href="#privacy"
              onClick={(e) => e.preventDefault()}
              className="transition-colors hover:text-ink"
            >
              {t.footer.privacy}
            </a>
            <a
              href="#terms"
              onClick={(e) => e.preventDefault()}
              className="transition-colors hover:text-ink"
            >
              {t.footer.terms}
            </a>
            <button
              type="button"
              onClick={handleResetDemo}
              className="cursor-pointer font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {t.nav.resetDemoData}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
