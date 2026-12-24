import {
  AlertTriangle,
  CheckCircle2,
  Package,
  PauseCircle,
  Pencil,
  Plus,
  QrCode,
  Search,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { useLanguage } from '@/i18n/LanguageContext';
import { localizeProduct } from '@/lib/catalog';
import type { StoredProduct } from '@/lib/demoStore';
import { cn } from '@/lib/utils';

export interface SellerProductsTabProps {
  readonly products: readonly StoredProduct[];
  readonly staticProductIds: ReadonlySet<string>;
  readonly globalQuery?: string;
  readonly onAddProduct: () => void;
  readonly onEditProduct: (product: StoredProduct) => void;
  readonly onToggleStock: (productId: string) => void;
  readonly onDeleteProduct: (product: StoredProduct) => void;
  readonly onViewQrTag: (product: StoredProduct) => void;
}

type StockFilter = 'all' | 'in' | 'out';

export function SellerProductsTab({
  products,
  staticProductIds,
  globalQuery = '',
  onAddProduct,
  onEditProduct,
  onToggleStock,
  onDeleteProduct,
  onViewQrTag,
}: SellerProductsTabProps) {
  const { lang, t } = useLanguage();
  const [localQuery, setLocalQuery] = useState('');
  const [stockFilter, setStockFilter] = useState<StockFilter>('all');

  const effectiveQuery = (localQuery || globalQuery).trim().toLowerCase();
  const inStockCount = products.filter((p) => p.inStock).length;
  const outOfStockCount = products.length - inStockCount;

  const filtered = useMemo(() => {
    return products.filter((item) => {
      if (stockFilter === 'in' && !item.inStock) return false;
      if (stockFilter === 'out' && item.inStock) return false;
      if (!effectiveQuery) return true;
      return [
        item.title,
        item.titleAm,
        item.id,
        item.certificateId,
        item.category,
        item.originRegion,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(effectiveQuery);
    });
  }, [products, effectiveQuery, stockFilter]);

  const filterButtons: Array<{ key: StockFilter; label: string }> = [
    { key: 'all', label: `${t.seller.filterAll} (${products.length})` },
    { key: 'in', label: `${t.seller.inStock} (${inStockCount})` },
    { key: 'out', label: `${t.seller.outOfStock} (${outOfStockCount})` },
  ];

  return (
    <section className="flex flex-col gap-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-display text-2xl font-semibold leading-[30px] text-ink">
            {t.seller.productsTitle}
          </h2>
          <div className="flex items-center gap-1.5 border-l border-border pl-3">
            {filterButtons.map((btn) => {
              const active = stockFilter === btn.key;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setStockFilter(btn.key)}
                  className={cn(
                    'cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    active
                      ? 'bg-ink text-surface'
                      : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
                  )}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex items-center lg:hidden">
            <Search
              className="pointer-events-none absolute left-3 h-4 w-4 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label={t.seller.searchAria}
              placeholder={t.seller.searchPlaceholder}
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              className="h-9 w-full rounded-[var(--radius-sm)] border border-border bg-surface pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary sm:w-56"
            />
          </div>

          <span className="hidden text-xs text-ink-muted xl:inline">
            {t.seller.autoCertNote}
          </span>

          <Button size="sm" onClick={onAddProduct} className="h-9 lg:hidden">
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{t.seller.addProductShort}</span>
          </Button>
        </div>
      </div>

      {products.length === 0 ? (
        <EmptyState
          icon={<Package className="h-6 w-6" aria-hidden="true" />}
          title={t.seller.emptyProductsTitle}
          description={t.seller.emptyProductsBody}
          className="border-dashed bg-bg"
          actions={
            <Button onClick={onAddProduct}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{t.seller.addNewProduct}</span>
            </Button>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Search className="h-5 w-5" aria-hidden="true" />}
          title={t.seller.noMatchingProductsTitle}
          description={t.seller.noMatchingProductsBody}
          className="border-dashed bg-bg py-8"
        />
      ) : (
        <>
          {/* Desktop full-width data table */}
          <div className="hidden w-full overflow-x-auto border-t border-border md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-border text-xs font-semibold text-ink-muted">
                  <th className="py-3 pr-4">{t.seller.colCraftIds}</th>
                  <th className="px-4 py-3">{t.seller.colCategory}</th>
                  <th className="px-4 py-3">{t.seller.colOrigin}</th>
                  <th className="px-4 py-3 text-right">{t.seller.colPrice}</th>
                  <th className="px-4 py-3 text-right">{t.seller.colQty}</th>
                  <th className="px-4 py-3">{t.seller.colAvailability}</th>
                  <th className="py-3 pl-4 text-right">{t.seller.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border border-b border-border">
                {filtered.map((product) => {
                  const copy = localizeProduct(product, lang);
                  const isSeeded = staticProductIds.has(product.id);
                  const qty = product.stockQuantity ?? (product.inStock ? 1 : 0);
                  const isLow = product.inStock && qty > 0 && qty <= 3;
                  return (
                    <tr
                      key={product.id}
                      className="transition-colors hover:bg-surface/60"
                    >
                      <td className="py-3.5 pr-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.images[0]}
                            alt={copy.title}
                            className="h-12 w-12 shrink-0 rounded-[var(--radius-sm)] object-cover"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-ink">
                              {copy.title}
                            </p>
                            <p className="truncate font-mono text-xs text-ink-muted tabular-nums">
                              {product.id} • {product.certificateId}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="rounded-full bg-surface-muted px-2.5 py-1 text-xs font-semibold text-ink">
                          {copy.category}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-sm text-ink-muted">
                        {copy.originRegion}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono text-sm font-semibold text-ink tabular-nums">
                        ${product.priceUsd}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono text-xs font-medium tabular-nums">
                        <span
                          className={cn(
                            !product.inStock || qty === 0
                              ? 'text-danger'
                              : isLow
                                ? 'text-on-accent-soft'
                                : 'text-ink',
                          )}
                        >
                          {isLow
                            ? `${qty} ${t.seller.qtyLeft}`
                            : `${qty} ${t.seller.qtyPcs}`}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <button
                          type="button"
                          onClick={() => onToggleStock(product.id)}
                          aria-label={`${t.seller.toggleStockAria} ${copy.title}`}
                          className={cn(
                            'inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                            !product.inStock || qty === 0
                              ? 'bg-danger-soft text-on-danger-soft'
                              : isLow
                                ? 'bg-accent-soft text-on-accent-soft'
                                : 'bg-verified-soft text-on-verified-soft',
                          )}
                        >
                          {!product.inStock || qty === 0 ? (
                            <PauseCircle
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                          ) : isLow ? (
                            <AlertTriangle
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <CheckCircle2
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span>
                            {!product.inStock || qty === 0
                              ? t.seller.outOfStock
                              : isLow
                                ? t.seller.lowStock
                                : t.seller.inStock}
                          </span>
                        </button>
                      </td>
                      <td className="py-3.5 pl-4 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onViewQrTag(product)}
                            aria-label={`${t.seller.viewQrTagAria} ${copy.title}`}
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          >
                            <QrCode className="h-[18px] w-[18px]" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onEditProduct(product)}
                            aria-label={`${t.seller.editProductAria} ${copy.title}`}
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                          >
                            <Pencil className="h-[18px] w-[18px]" aria-hidden="true" />
                          </button>
                          {!isSeeded && (
                            <button
                              type="button"
                              onClick={() => onDeleteProduct(product)}
                              aria-label={`${t.seller.deleteProductAria} ${copy.title}`}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-ink-muted transition-colors hover:bg-danger-soft hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                              <Trash2 className="h-[18px] w-[18px]" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile hairline rows */}
          <div className="divide-y divide-border border-t border-b border-border md:hidden">
            {filtered.map((product) => {
              const copy = localizeProduct(product, lang);
              const isSeeded = staticProductIds.has(product.id);
              const qty = product.stockQuantity ?? (product.inStock ? 1 : 0);
              const isLow = product.inStock && qty > 0 && qty <= 3;
              return (
                <div
                  key={product.id}
                  className="flex flex-col gap-3 py-3.5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <img
                        src={product.images[0]}
                        alt={copy.title}
                        className="h-11 w-11 shrink-0 rounded-[var(--radius-sm)] object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">
                          {copy.title}
                        </p>
                        <p className="truncate font-mono text-xs text-ink-muted tabular-nums">
                          {product.certificateId} • ${product.priceUsd} • {qty}{' '}
                          {t.seller.qtyPcs}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleStock(product.id)}
                      className={cn(
                        'shrink-0 cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold',
                        !product.inStock || qty === 0
                          ? 'bg-danger-soft text-on-danger-soft'
                          : isLow
                            ? 'bg-accent-soft text-on-accent-soft'
                            : 'bg-verified-soft text-on-verified-soft',
                      )}
                    >
                      {!product.inStock || qty === 0
                        ? t.seller.outOfStock
                        : isLow
                          ? t.seller.lowStock
                          : t.seller.inStock}
                    </button>
                  </div>
                  <div className="flex items-center justify-end gap-1.5">
                    <Button
                      variant="outline"
                      size="compact"
                      onClick={() => onViewQrTag(product)}
                    >
                      <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>QR</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="compact"
                      onClick={() => onEditProduct(product)}
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                    {!isSeeded && (
                      <Button
                        variant="outline"
                        size="compact"
                        onClick={() => onDeleteProduct(product)}
                        className="text-danger hover:bg-danger-soft"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
