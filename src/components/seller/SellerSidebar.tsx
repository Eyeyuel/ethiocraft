import {
  BadgeCheck,
  ExternalLink,
  LayoutDashboard,
  Moon,
  Package,
  QrCode,
  RotateCcw,
  Settings2,
  Store,
  Sun,
  Truck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';
import { useTheme } from '@/theme/ThemeContext';
import type { SellerProfile } from '@/types/demo';

export type SellerTabKey = 'overview' | 'products' | 'orders' | 'profile';

export interface SellerSidebarProps {
  readonly seller: SellerProfile;
  readonly activeTab: SellerTabKey;
  readonly productsCount: number;
  readonly pendingOrdersCount: number;
  readonly onTabChange: (tab: SellerTabKey) => void;
  readonly onResetDemo: () => void;
}

export function SellerSidebar({
  seller,
  activeTab,
  productsCount,
  pendingOrdersCount,
  onTabChange,
  onResetDemo,
}: SellerSidebarProps) {
  const { lang, t } = useLanguage();
  const { resolvedTheme, toggleTheme } = useTheme();

  const shopName =
    lang === 'am' && seller.shopNameAm ? seller.shopNameAm : seller.shopName;
  const shortShop = shopName.split(' ').slice(0, 2).join(' ');

  const tabs: Array<{
    key: SellerTabKey;
    label: string;
    mobileLabel: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }> = [
    {
      key: 'overview',
      label: t.seller.tabOverview,
      mobileLabel: t.seller.tabOverview,
      icon: LayoutDashboard,
    },
    {
      key: 'products',
      label: t.seller.tabProducts,
      mobileLabel: `${t.seller.tabProductsShort} (${productsCount})`,
      icon: Package,
    },
    {
      key: 'orders',
      label: t.seller.tabOrders,
      mobileLabel:
        pendingOrdersCount > 0
          ? `${t.seller.tabOrdersShort} (${pendingOrdersCount})`
          : t.seller.tabOrdersShort,
      icon: Truck,
      badge: pendingOrdersCount > 0 ? pendingOrdersCount : undefined,
    },
    {
      key: 'profile',
      label: t.seller.tabProfile,
      mobileLabel: t.seller.tabProfileShort,
      icon: Settings2,
    },
  ];

  return (
    <>
      {/* Mobile Workspace Top Bar + Underline Tab Strip */}
      <div className="flex flex-col lg:hidden">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-2 border-b border-border bg-surface/95 px-4 backdrop-blur-md">
          <Link to="/" className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-primary text-primary-ink">
              <QrCode className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <span className="font-display text-base font-semibold text-ink">
              {t.seller.studioSubtitle}
            </span>
          </Link>

          <div className="flex items-center gap-1.5">
            <Link
              to={`/sellers/${seller.slug}`}
              className="inline-flex items-center gap-1 rounded-full bg-surface-muted px-2.5 py-1 text-xs font-semibold text-ink"
            >
              <BadgeCheck
                className="h-3.5 w-3.5 shrink-0 text-verified"
                aria-hidden="true"
              />
              <span className="max-w-24 truncate">{shortShop}</span>
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.theme.toggleAria}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border border-border bg-surface text-ink"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="h-4 w-4 text-accent" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </header>

        <nav
          role="tablist"
          aria-label={t.seller.tabsAria}
          className="flex items-center gap-5 overflow-x-auto border-b border-border bg-surface px-4"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTabChange(tab.key)}
                className={cn(
                  'relative shrink-0 cursor-pointer whitespace-nowrap py-2.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  active
                    ? 'text-primary'
                    : 'text-ink-muted hover:text-ink',
                )}
              >
                {tab.mobileLabel}
                {active && (
                  <motion.span
                    layoutId="seller-mobile-underline"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-primary"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Desktop Flush Full-Height Left Sidebar Rail */}
      <aside
        aria-label={t.seller.workspaceNavAria}
        className="hidden w-64 shrink-0 flex-col justify-between border-r border-border bg-surface lg:sticky lg:top-0 lg:flex lg:h-dvh"
      >
        <div className="flex flex-col">
          {/* Brand Header */}
          <Link
            to="/"
            className="flex h-14 items-center gap-2.5 border-b border-border px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-primary text-primary-ink">
              <QrCode className="h-[18px] w-[18px]" aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-semibold text-ink">
                {t.brand.name}
              </span>
              <span className="mt-0.5 text-[11px] font-semibold text-ink-muted">
                {t.seller.studioSubtitle}
              </span>
            </span>
          </Link>

          {/* Active Cooperative Card */}
          <div className="border-b border-border p-3">
            <Link
              to={`/sellers/${seller.slug}`}
              className="flex items-center gap-2.5 rounded-[var(--radius-sm)] bg-surface-muted px-2.5 py-2 transition-colors hover:bg-border/60"
            >
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-verified-soft text-on-verified-soft">
                <Store className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="truncate text-xs font-semibold text-ink">
                  {shopName}
                </span>
                <span className="text-[11px] font-semibold text-verified">
                  {t.seller.verifiedDemoShort}
                </span>
              </span>
            </Link>
          </div>

          {/* Primary Workspace Nav */}
          <nav className="flex flex-col gap-1 p-3">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onTabChange(tab.key)}
                  className={cn(
                    'relative flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-left text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    active
                      ? 'text-ink'
                      : 'text-ink-muted hover:bg-surface-muted/60 hover:text-ink',
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="seller-rail-active"
                      transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                      className="absolute inset-0 rounded-[var(--radius-sm)] border-l-2 border-primary bg-surface-muted"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2.5">
                    <Icon
                      className={cn(
                        'h-[18px] w-[18px] shrink-0',
                        active ? 'text-primary' : 'text-ink-muted',
                      )}
                      aria-hidden="true"
                    />
                    <span>{tab.label}</span>
                  </span>
                  {tab.badge !== undefined && (
                    <span className="relative z-10 inline-flex min-w-5 items-center justify-center rounded-full bg-accent-soft px-1.5 py-0.5 font-mono text-[11px] font-semibold text-on-accent-soft tabular-nums">
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Pinned Bottom Links */}
        <div className="flex flex-col gap-1 border-t border-border p-3">
          <Link
            to={`/sellers/${seller.slug}`}
            className="flex items-center gap-2.5 rounded-[var(--radius-sm)] px-3 py-2 text-xs font-semibold text-ink transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ExternalLink
              className="h-4 w-4 shrink-0 text-ink-muted"
              aria-hidden="true"
            />
            <span>{t.seller.viewStorefront}</span>
          </Link>
          <button
            type="button"
            onClick={onResetDemo}
            className="flex w-full cursor-pointer items-center gap-2.5 rounded-[var(--radius-sm)] px-3 py-2 text-left text-xs font-semibold text-ink-muted transition-colors hover:bg-danger-soft hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.nav.resetDemoData}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
