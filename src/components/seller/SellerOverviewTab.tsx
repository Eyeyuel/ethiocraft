import {
  ArrowRight,
  BadgeCheck,
  Clock,
  Plus,
  Printer,
  Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { useLanguage } from '@/i18n/LanguageContext';
import type { StoredProduct } from '@/lib/demoStore';
import type { DemoOrder, SellerProfile } from '@/types/demo';

export interface SellerOverviewTabProps {
  readonly seller: SellerProfile;
  readonly products: readonly StoredProduct[];
  readonly orders: readonly DemoOrder[];
  readonly onAddProduct: () => void;
  readonly onOpenOrders: () => void;
}

export function SellerOverviewTab({
  seller,
  products,
  orders,
  onAddProduct,
  onOpenOrders,
}: SellerOverviewTabProps) {
  const { t } = useLanguage();

  const inStockCount = products.filter((p) => p.inStock).length;
  const toShipCount = orders.filter((o) => o.status === 'ordered').length;
  const verifiedCount = orders.filter(
    (o) => o.status === 'verified_received',
  ).length;
  const recentOrders = orders.slice(0, 3);

  const kpis = [
    { label: t.seller.kpiListed, value: products.length, accent: 'text-ink' },
    { label: t.seller.kpiInStock, value: inStockCount, accent: 'text-verified' },
    { label: t.seller.kpiToShip, value: toShipCount, accent: 'text-primary' },
    { label: t.seller.kpiVerified, value: verifiedCount, accent: 'text-verified' },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="hidden font-display text-[36px] font-semibold leading-[42px] tracking-[-0.5px] text-ink lg:block">
            {t.seller.overviewTitle}
          </h1>
          <p className="text-sm leading-[22px] text-ink-muted">
            {t.seller.overviewSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button onClick={onAddProduct} className="w-full sm:w-auto">
            <Plus className="h-[18px] w-[18px]" aria-hidden="true" />
            <span>{t.seller.addNewProduct}</span>
          </Button>
          <Button asChild variant="secondary" size="sm" className="h-10">
            <Link to={`/sellers/${seller.slug}`}>{t.seller.viewStorefront}</Link>
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="h-10"
            onClick={onOpenOrders}
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>{t.seller.printQrTags}</span>
          </Button>
        </div>
      </div>

      {/* 4 KPI Stat Cards */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="flex flex-col gap-1 rounded-[var(--radius-lg)] border border-border bg-surface p-4"
          >
            <span className="text-xs font-semibold text-ink-muted">
              {kpi.label}
            </span>
            <span
              className={`font-mono text-2xl font-semibold tabular-nums ${kpi.accent}`}
            >
              {kpi.value}
            </span>
          </div>
        ))}
      </div>

      {/* Recent Orders Preview */}
      <section className="flex flex-col gap-3 rounded-[var(--radius-lg)] border border-border bg-surface p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-xl font-semibold leading-[26px] text-ink">
            {t.seller.recentOrdersTitle}
          </h2>
          {orders.length > 0 && (
            <button
              type="button"
              onClick={onOpenOrders}
              className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>{t.seller.viewAllOrders}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {recentOrders.length === 0 ? (
          <EmptyState
            icon={<Truck className="h-5 w-5" aria-hidden="true" />}
            title={t.seller.emptyOrdersTitle}
            description={t.seller.emptyOrdersBody}
            className="border-dashed bg-bg py-8"
            actions={
              <Button asChild variant="secondary" size="sm">
                <Link to="/catalog">{t.seller.browseCatalogCta}</Link>
              </Button>
            }
          />
        ) : (
          <div className="flex flex-col divide-y divide-border">
            {recentOrders.map((order) => {
              const firstCert = order.items[0]?.certificateId ?? '';
              return (
                <div
                  key={order.referenceId}
                  className="flex flex-wrap items-center justify-between gap-2 py-3"
                >
                  <span className="font-mono text-xs font-medium text-ink tabular-nums">
                    {order.referenceId}
                  </span>
                  <span className="text-sm text-ink-muted">
                    {order.customerName} • {order.cityRegion}
                  </span>
                  {firstCert && (
                    <span className="font-mono text-xs font-medium text-primary tabular-nums">
                      {firstCert}
                    </span>
                  )}
                  {order.status === 'ordered' && (
                    <Badge variant="demo">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.seller.statusOrderedShort}</span>
                    </Badge>
                  )}
                  {order.status === 'shipped_with_tag' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-ink">
                      <Truck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.seller.statusShipped}</span>
                    </span>
                  )}
                  {order.status === 'verified_received' && (
                    <Badge variant="verified">
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.seller.statusVerified}</span>
                    </Badge>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
