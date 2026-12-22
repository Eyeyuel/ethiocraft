import {
  ExternalLink,
  LayoutDashboard,
  Package,
  Settings2,
  Store,
  Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';
import type { SellerProfile } from '@/types/demo';

export type SellerTabKey = 'overview' | 'products' | 'orders' | 'profile';

export interface SellerSidebarProps {
  readonly seller: SellerProfile;
  readonly activeTab: SellerTabKey;
  readonly pendingOrdersCount: number;
  readonly onTabChange: (tab: SellerTabKey) => void;
}

export function SellerSidebar({
  seller,
  activeTab,
  pendingOrdersCount,
  onTabChange,
}: SellerSidebarProps) {
  const { lang, t } = useLanguage();

  const shopName =
    lang === 'am' && seller.shopNameAm ? seller.shopNameAm : seller.shopName;

  const tabs: Array<{
    key: SellerTabKey;
    label: string;
    shortLabel: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }> = [
    {
      key: 'overview',
      label: t.seller.tabOverview,
      shortLabel: t.seller.tabOverview,
      icon: LayoutDashboard,
    },
    {
      key: 'products',
      label: t.seller.tabProducts,
      shortLabel: t.seller.tabProductsShort,
      icon: Package,
    },
    {
      key: 'orders',
      label: t.seller.tabOrders,
      shortLabel: t.seller.tabOrdersShort,
      icon: Truck,
      badge: pendingOrdersCount > 0 ? pendingOrdersCount : undefined,
    },
    {
      key: 'profile',
      label: t.seller.tabProfile,
      shortLabel: t.seller.tabProfileShort,
      icon: Settings2,
    },
  ];

  return (
    <>
      {/* Mobile Header + Scrollable Tab Pills */}
      <div className="flex flex-col gap-3 lg:hidden">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="font-display text-[26px] font-semibold leading-[32px] tracking-[-0.25px] text-ink">
              {t.seller.dashboardTitle}
            </h1>
            <p className="truncate text-sm text-ink-muted">{shopName}</p>
          </div>
          <Link
            to={`/sellers/${seller.slug}`}
            className="inline-flex shrink-0 items-center gap-1 rounded-[var(--radius-sm)] border border-border bg-surface-muted px-2.5 py-1.5 text-xs font-semibold text-ink hover:border-primary"
          >
            <Store className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <ExternalLink className="h-3 w-3 text-ink-muted" aria-hidden="true" />
          </Link>
        </div>

        <div
          role="tablist"
          aria-label={t.seller.tabsAria}
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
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
                  'inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-[120ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  active
                    ? 'bg-primary text-primary-ink'
                    : 'border border-border bg-surface-muted text-ink hover:border-primary',
                )}
              >
                <span>{tab.shortLabel}</span>
                {tab.badge !== undefined && (
                  <span
                    className={cn(
                      'inline-flex min-w-4 items-center justify-center rounded-full px-1 text-[11px] font-semibold tabular-nums',
                      active
                        ? 'bg-primary-ink/20 text-primary-ink'
                        : 'bg-primary text-primary-ink',
                    )}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Left Rail */}
      <aside
        aria-label={t.seller.workspaceNavAria}
        className="hidden flex-col gap-4 rounded-[var(--radius-lg)] border border-border bg-surface p-4 lg:sticky lg:top-20 lg:col-span-3 lg:flex"
      >
        <div className="flex items-center gap-3 border-b border-border pb-4">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-verified-soft text-on-verified-soft">
            <Store className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold leading-tight text-ink">
              {shopName}
            </p>
            <p className="text-xs font-semibold text-verified">
              {t.seller.verifiedBadge}
            </p>
          </div>
        </div>

        <nav className="flex flex-col gap-1">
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
                  'flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--radius-md)] px-3.5 py-2.5 text-left text-sm font-semibold transition-colors duration-[120ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  active
                    ? 'bg-primary text-primary-ink'
                    : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
                )}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  <span>{tab.label}</span>
                </span>
                {tab.badge !== undefined && (
                  <span
                    className={cn(
                      'inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums',
                      active
                        ? 'bg-primary-ink/20 text-primary-ink'
                        : 'bg-accent-soft text-on-accent-soft',
                    )}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-border pt-4">
          <Link
            to={`/sellers/${seller.slug}`}
            className="inline-flex w-full items-center justify-between gap-2 rounded-[var(--radius-md)] border border-border bg-surface-muted px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span>{t.seller.viewStorefront}</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
          <p className="mt-1.5 truncate font-mono text-xs text-ink-muted">
            /sellers/{seller.slug}
          </p>
        </div>
      </aside>
    </>
  );
}
