import { BadgeCheck, Clock, Printer, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { useLanguage } from '@/i18n/LanguageContext';
import { getProductById, localizeProduct } from '@/lib/catalog';
import type { DemoOrder, DemoOrderItem, SellerProfile } from '@/types/demo';

export interface SellerOrdersTabProps {
  readonly seller: SellerProfile;
  readonly orders: readonly DemoOrder[];
  readonly onMarkShipped: (referenceId: string) => void;
  readonly onOpenTagModal: (order: DemoOrder, item: DemoOrderItem) => void;
}

function formatShortDate(iso?: string): string {
  if (!iso) return '';
  return iso.slice(0, 10);
}

export function SellerOrdersTab({
  seller,
  orders,
  onMarkShipped,
  onOpenTagModal,
}: SellerOrdersTabProps) {
  const { lang, t } = useLanguage();

  return (
    <section className="flex flex-col gap-5">
      <div>
        <h2 className="font-display text-2xl font-semibold leading-[30px] text-ink sm:text-[32px] sm:leading-[38px]">
          {t.seller.ordersTitle}
        </h2>
        <p className="mt-1 text-sm leading-[22px] text-ink-muted">
          {t.seller.ordersSubtitle}
        </p>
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
      ) : (
        <div className="flex flex-col gap-4">
          {orders.map((order) => {
            const sellerItems = order.items.filter(
              (item) => item.sellerSlug === seller.slug,
            );
            const displayItems =
              sellerItems.length > 0 ? sellerItems : order.items;

            return (
              <article
                key={order.referenceId}
                className="flex flex-col gap-4 rounded-[var(--radius-lg)] border border-border bg-surface p-4 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-mono text-[13px] font-medium text-ink tabular-nums">
                      {order.referenceId}
                    </span>
                    <span className="text-sm text-ink-muted">
                      {order.customerName} • {order.cityRegion}
                    </span>
                  </div>

                  {order.status === 'ordered' && (
                    <Badge variant="demo" role="status">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.seller.statusOrdered}</span>
                    </Badge>
                  )}
                  {order.status === 'shipped_with_tag' && (
                    <span
                      role="status"
                      className="inline-flex items-center gap-1 rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-ink"
                    >
                      <Truck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {t.seller.statusShipped}
                        {order.shippedAt
                          ? ` • ${formatShortDate(order.shippedAt)}`
                          : ''}
                      </span>
                    </span>
                  )}
                  {order.status === 'verified_received' && (
                    <Badge variant="verified" role="status">
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.seller.statusVerified}</span>
                    </Badge>
                  )}
                </div>

                <div className="flex flex-col gap-3">
                  {displayItems.map((item) => {
                    const catalogProduct = getProductById(item.productId);
                    const title = catalogProduct
                      ? localizeProduct(catalogProduct, lang).title
                      : item.title;
                    const thumb =
                      catalogProduct?.images[0] ?? '/images/craft_shemma_shawl.jpg';
                    const lineTotal = item.unitPriceUsd * item.quantity;

                    return (
                      <div
                        key={`${order.referenceId}-${item.productId}`}
                        className="flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <img
                            src={thumb}
                            alt={title}
                            className="h-14 w-14 shrink-0 rounded-[var(--radius-sm)] border border-border bg-surface-muted object-cover"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-base font-semibold text-ink">
                              {title} × {item.quantity}
                            </p>
                            <p
                              className={
                                order.status === 'verified_received'
                                  ? 'truncate font-mono text-xs font-medium text-verified tabular-nums'
                                  : 'truncate font-mono text-xs font-medium text-primary tabular-nums'
                              }
                            >
                              {item.certificateId} • ${lineTotal} USD
                              {order.status === 'verified_received'
                                ? ` • ${t.seller.buyerScannedNote}`
                                : ''}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => onOpenTagModal(order, item)}
                          >
                            <Printer className="h-4 w-4" aria-hidden="true" />
                            <span>
                              {order.status === 'ordered'
                                ? t.seller.printViewTagButton
                                : t.seller.reprintTagButton}
                            </span>
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {order.status === 'ordered' && (
                  <div className="flex justify-end border-t border-border pt-3">
                    <Button
                      size="sm"
                      onClick={() => onMarkShipped(order.referenceId)}
                    >
                      <Truck className="h-4 w-4" aria-hidden="true" />
                      <span>{t.seller.markShippedButton}</span>
                    </Button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
