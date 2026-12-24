import {
  BadgeCheck,
  CheckCircle2,
  Circle,
  CircleDot,
  Printer,
  QrCode,
  Truck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { useLanguage } from '@/i18n/LanguageContext';
import { getProductById, localizeProduct } from '@/lib/catalog';
import { cn } from '@/lib/utils';
import type {
  DemoOrder,
  DemoOrderItem,
  OrderStatus,
  SellerProfile,
} from '@/types/demo';

export interface SellerOrdersTabProps {
  readonly seller: SellerProfile;
  readonly orders: readonly DemoOrder[];
  readonly onMarkShipped: (referenceId: string) => void;
  readonly onOpenTagModal: (order: DemoOrder, item: DemoOrderItem) => void;
}

type OrderFilter = 'all' | OrderStatus;

export function SellerOrdersTab({
  seller,
  orders,
  onMarkShipped,
  onOpenTagModal,
}: SellerOrdersTabProps) {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<OrderFilter>('all');

  const counts = useMemo(
    () => ({
      all: orders.length,
      ordered: orders.filter((o) => o.status === 'ordered').length,
      shipped_with_tag: orders.filter((o) => o.status === 'shipped_with_tag')
        .length,
      verified_received: orders.filter((o) => o.status === 'verified_received')
        .length,
    }),
    [orders],
  );

  const visibleOrders = useMemo(() => {
    if (filter === 'all') return orders;
    return orders.filter((o) => o.status === filter);
  }, [orders, filter]);

  const filterTabs: Array<{ key: OrderFilter; label: string }> = [
    { key: 'all', label: `${t.seller.filterAllOrders} (${counts.all})` },
    { key: 'ordered', label: `${t.seller.filterToShip} (${counts.ordered})` },
    {
      key: 'shipped_with_tag',
      label: `${t.seller.filterShipped} (${counts.shipped_with_tag})`,
    },
    {
      key: 'verified_received',
      label: `${t.seller.filterVerified} (${counts.verified_received})`,
    },
  ];

  return (
    <section className="flex flex-col gap-5">
      {/* Segmented Underline Filter Bar */}
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border">
        <div
          role="tablist"
          aria-label={t.seller.ordersTitle}
          className="flex items-center gap-6 overflow-x-auto"
        >
          {filterTabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className={cn(
                  'relative shrink-0 cursor-pointer whitespace-nowrap pb-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  active
                    ? 'text-primary'
                    : 'text-ink-muted hover:text-ink',
                )}
              >
                {tab.label}
                {active && (
                  <motion.span
                    layoutId="order-filter-underline"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-primary"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        <span className="hidden pb-2.5 text-xs text-ink-muted xl:inline">
          {t.seller.ordersDemoNote}
        </span>
      </div>

      {orders.length === 0 ? (
        <EmptyState
          icon={<Truck className="h-6 w-6" aria-hidden="true" />}
          title={t.seller.emptyOrdersTitle}
          description={t.seller.emptyOrdersBody}
          actions={
            <Button asChild variant="secondary">
              <Link to="/catalog">{t.seller.browseCatalogCta}</Link>
            </Button>
          }
        />
      ) : visibleOrders.length === 0 ? (
        <EmptyState
          icon={<Truck className="h-5 w-5" aria-hidden="true" />}
          title={t.seller.emptyOrdersTitle}
          description={t.seller.ordersSubtitle}
          className="border-dashed bg-bg py-8"
        />
      ) : (
        <div className="divide-y divide-border border-b border-border">
          {visibleOrders.map((order) => {
            const sellerItems = order.items.filter(
              (item) => item.sellerSlug === seller.slug,
            );
            const firstItem = sellerItems[0] ?? order.items[0];
            const catalogProduct = firstItem
              ? getProductById(firstItem.productId)
              : undefined;
            const title = catalogProduct
              ? localizeProduct(catalogProduct, lang).title
              : firstItem?.title ?? '';
            const thumb =
              catalogProduct?.images[0] ?? '/images/craft_shemma_shawl.jpg';
            const lineTotal = firstItem
              ? firstItem.unitPriceUsd * firstItem.quantity
              : order.subtotalUsd;

            const isShipped =
              order.status === 'shipped_with_tag' ||
              order.status === 'verified_received';
            const isVerified = order.status === 'verified_received';

            return (
              <div
                key={order.referenceId}
                className="grid grid-cols-1 items-center gap-4 py-5 xl:grid-cols-12 xl:gap-6"
              >
                {/* Col 1: Product + Order details */}
                <div className="flex min-w-0 items-center gap-3.5 xl:col-span-4">
                  <img
                    src={thumb}
                    alt={title}
                    className="h-14 w-14 shrink-0 rounded-[var(--radius-sm)] object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-mono text-xs text-ink-muted tabular-nums">
                      {order.referenceId}
                    </p>
                    <p className="truncate text-sm font-semibold text-ink">
                      {title} × {firstItem?.quantity ?? 1}
                    </p>
                    <p className="truncate text-xs text-ink-muted">
                      {order.customerName} • {order.cityRegion} •{' '}
                      <span className="font-mono tabular-nums">${lineTotal}</span>
                    </p>
                  </div>
                </div>

                {/* Col 2: Visual 3-Step Fulfillment Progress */}
                <div className="flex items-center gap-2 xl:col-span-4">
                  <span
                    className={cn(
                      'inline-flex shrink-0 items-center gap-1 text-xs font-semibold',
                      isShipped ? 'text-verified' : 'text-primary',
                    )}
                  >
                    {isShipped ? (
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <CircleDot className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{t.seller.stepOrdered}</span>
                  </span>

                  <span
                    className={cn(
                      'h-px flex-1',
                      isShipped ? 'bg-verified' : 'bg-border',
                    )}
                  />

                  <span
                    className={cn(
                      'inline-flex shrink-0 items-center gap-1 text-xs font-semibold',
                      isVerified
                        ? 'text-verified'
                        : isShipped
                          ? 'text-primary'
                          : 'text-ink-muted',
                    )}
                  >
                    {isVerified ? (
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    ) : isShipped ? (
                      <Truck className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Circle className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{t.seller.stepTagAttached}</span>
                  </span>

                  <span
                    className={cn(
                      'h-px flex-1',
                      isVerified ? 'bg-verified' : 'bg-border',
                    )}
                  />

                  <span
                    className={cn(
                      'inline-flex shrink-0 items-center gap-1 text-xs font-semibold',
                      isVerified ? 'text-verified' : 'text-ink-muted',
                    )}
                  >
                    {isVerified ? (
                      <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Circle className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{t.seller.stepVerified}</span>
                  </span>
                </div>

                {/* Col 3: Primary Action / Status Pill */}
                <div className="flex flex-wrap items-center gap-2 xl:col-span-4 xl:justify-end">
                  {order.status === 'ordered' && (
                    <>
                      <Button
                        size="sm"
                        onClick={() => onMarkShipped(order.referenceId)}
                        className="rounded-[var(--radius-sm)]"
                      >
                        {t.seller.markShippedButton}
                      </Button>
                      {firstItem && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onOpenTagModal(order, firstItem)}
                        >
                          <QrCode className="h-4 w-4" aria-hidden="true" />
                          <span>{t.seller.printViewTagButton}</span>
                        </Button>
                      )}
                    </>
                  )}
                  {order.status === 'shipped_with_tag' && firstItem && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onOpenTagModal(order, firstItem)}
                    >
                      <Printer className="h-4 w-4" aria-hidden="true" />
                      <span>{t.seller.reprintTagButton}</span>
                    </Button>
                  )}
                  {order.status === 'verified_received' && (
                    <Badge variant="verified" role="status">
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.seller.buyerScannedNote}</span>
                    </Badge>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
