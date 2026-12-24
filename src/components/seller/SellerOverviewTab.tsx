import {
  BadgeCheck,
  Clock,
  Plus,
  Printer,
  QrCode,
  Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { useLanguage } from '@/i18n/LanguageContext';
import { getProductById, localizeProduct } from '@/lib/catalog';
import type { StoredProduct } from '@/lib/demoStore';
import type { DemoOrder, DemoOrderItem } from '@/types/demo';

export interface SellerOverviewTabProps {
  readonly products: readonly StoredProduct[];
  readonly orders: readonly DemoOrder[];
  readonly onAddProduct: () => void;
  readonly onOpenOrders: () => void;
  readonly onOpenProducts: () => void;
  readonly onOpenTagModal: (order: DemoOrder, item: DemoOrderItem) => void;
}

export function SellerOverviewTab({
  products,
  orders,
  onAddProduct,
  onOpenOrders,
  onOpenProducts,
  onOpenTagModal,
}: SellerOverviewTabProps) {
  const { lang, t } = useLanguage();

  const inStockCount = products.filter((p) => p.inStock).length;
  const orderedCount = orders.filter((o) => o.status === 'ordered').length;
  const shippedCount = orders.filter(
    (o) => o.status === 'shipped_with_tag',
  ).length;
  const verifiedCount = orders.filter(
    (o) => o.status === 'verified_received',
  ).length;
  const totalOrders = Math.max(1, orderedCount + shippedCount + verifiedCount);
  const recentOrders = orders.slice(0, 3);
  const previewProducts = products.slice(0, 3);

  return (
    <div className="flex flex-col gap-8">
      {/* Asymmetric Borderless KPI Row with Hairline Dividers */}
      <section
        aria-label={t.seller.overviewTitle}
        className="grid grid-cols-2 border-b border-border pb-6 lg:grid-cols-4"
      >
        <div className="flex flex-col gap-1 border-r border-b border-border pb-4 pr-4 lg:border-b-0 lg:pb-0 lg:pr-6">
          <span className="text-xs font-semibold text-ink-muted">
            {t.seller.kpiListed}
          </span>
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-mono text-[32px] font-semibold leading-[38px] text-ink tabular-nums">
              {products.length}
            </span>
            <span className="text-xs font-semibold text-verified">
              {inStockCount} {t.seller.inStock.toLowerCase()}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1 border-b border-border pb-4 pl-4 lg:border-r lg:border-b-0 lg:px-6 lg:pb-0">
          <span className="text-xs font-semibold text-ink-muted">
            {t.seller.kpiToShip}
          </span>
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-mono text-[32px] font-semibold leading-[38px] text-primary tabular-nums">
              {orderedCount}
            </span>
            <span className="text-xs text-ink-muted">{t.seller.tagBadge}</span>
          </div>
        </div>

        <div className="flex flex-col gap-1 border-r border-border pt-4 pr-4 lg:px-6 lg:pt-0">
          <span className="text-xs font-semibold text-ink-muted">
            {t.seller.kpiVerified}
          </span>
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-mono text-[32px] font-semibold leading-[38px] text-verified tabular-nums">
              {verifiedCount}
            </span>
            <span className="text-xs text-ink-muted">{t.seller.verifiedDemoShort}</span>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 pt-4 pl-4 lg:pl-6 lg:pt-0">
          <span className="text-xs font-semibold text-ink-muted">
            {t.seller.fulfillmentPipeline}
          </span>
          <div className="flex h-2 w-full overflow-hidden rounded-full bg-surface-muted">
            {orderedCount > 0 && (
              <span
                style={{ width: `${(orderedCount / totalOrders) * 100}%` }}
                className="h-full bg-accent"
              />
            )}
            {shippedCount > 0 && (
              <span
                style={{ width: `${(shippedCount / totalOrders) * 100}%` }}
                className="h-full bg-primary"
              />
            )}
            {verifiedCount > 0 && (
              <span
                style={{ width: `${(verifiedCount / totalOrders) * 100}%` }}
                className="h-full bg-verified"
              />
            )}
          </div>
          <span className="font-mono text-xs text-ink-muted tabular-nums">
            {orderedCount} {t.seller.orderedLabel} • {shippedCount}{' '}
            {t.seller.shippedLabel} • {verifiedCount} {t.seller.verifiedLabel}
          </span>
        </div>
      </section>

      {/* Mobile Primary Add CTA */}
      <div className="lg:hidden">
        <Button onClick={onAddProduct} size="full">
          <Plus className="h-[18px] w-[18px]" aria-hidden="true" />
          <span>{t.seller.addProductShort}</span>
        </Button>
      </div>

      {/* Needs Attention Hairline Order Strip */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-xl font-semibold leading-[26px] text-ink">
            {t.seller.needsAttention}
          </h2>
          {orders.length > 0 && (
            <button
              type="button"
              onClick={onOpenOrders}
              className="cursor-pointer text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {t.seller.viewAllOrders} ({orders.length}) →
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
          <div className="divide-y divide-border border-t border-b border-border">
            {recentOrders.map((order) => {
              const firstItem = order.items[0];
              const catalogItem = firstItem
                ? getProductById(firstItem.productId)
                : undefined;
              const itemTitle = catalogItem
                ? localizeProduct(catalogItem, lang).title
                : firstItem?.title ?? '';

              return (
                <div
                  key={order.referenceId}
                  className="flex flex-wrap items-center justify-between gap-3 py-3"
                >
                  <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-1">
                    <span className="font-mono text-xs font-medium text-ink tabular-nums">
                      {order.referenceId}
                    </span>
                    {firstItem && (
                      <span className="text-sm font-medium text-ink">
                        {itemTitle} × {firstItem.quantity}
                      </span>
                    )}
                    <span className="text-sm text-ink-muted">
                      {order.customerName} • {order.cityRegion}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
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

                    {firstItem && (
                      <Button
                        variant="outline"
                        size="compact"
                        onClick={() => onOpenTagModal(order, firstItem)}
                      >
                        {order.status === 'ordered' ? (
                          <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span className="hidden sm:inline">
                          {order.status === 'ordered'
                            ? t.seller.printQrTags
                            : t.seller.reprintTagButton}
                        </span>
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Listed Crafts Quick Preview */}
      {previewProducts.length > 0 && (
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-xl font-semibold leading-[26px] text-ink">
              {t.seller.productsTitle}
            </h2>
            <button
              type="button"
              onClick={onOpenProducts}
              className="cursor-pointer text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {t.seller.tabProducts} ({products.length}) →
            </button>
          </div>
          <div className="divide-y divide-border border-t border-b border-border">
            {previewProducts.map((product) => {
              const title = localizeProduct(product, lang).title;
              return (
                <div
                  key={product.id}
                  className="flex items-center justify-between gap-3 py-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <img
                      src={product.images[0]}
                      alt={title}
                      className="h-11 w-11 shrink-0 rounded-[var(--radius-sm)] object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-ink">
                        {title}
                      </p>
                      <p className="truncate font-mono text-xs text-ink-muted tabular-nums">
                        {product.certificateId} • ${product.priceUsd}
                      </p>
                    </div>
                  </div>
                  <Badge variant={product.inStock ? 'verifiedCompact' : 'demo'}>
                    <span>
                      {product.inStock ? t.seller.inStock : t.seller.outOfStock}
                    </span>
                  </Badge>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
