import {
  Package,
  Pencil,
  Plus,
  QrCode,
  Search,
  ToggleLeft,
  ToggleRight,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { Input } from '@/components/ui/Input';
import { useLanguage } from '@/i18n/LanguageContext';
import { localizeProduct } from '@/lib/catalog';
import type { StoredProduct } from '@/lib/demoStore';
import { cn } from '@/lib/utils';

export interface SellerProductsTabProps {
  readonly products: readonly StoredProduct[];
  readonly staticProductIds: ReadonlySet<string>;
  readonly onAddProduct: () => void;
  readonly onEditProduct: (product: StoredProduct) => void;
  readonly onToggleStock: (productId: string) => void;
  readonly onDeleteProduct: (product: StoredProduct) => void;
  readonly onViewQrTag: (product: StoredProduct) => void;
}

export function SellerProductsTab({
  products,
  staticProductIds,
  onAddProduct,
  onEditProduct,
  onToggleStock,
  onDeleteProduct,
  onViewQrTag,
}: SellerProductsTabProps) {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((item) => {
      if (inStockOnly && !item.inStock) return false;
      if (!q) return true;
      return [
        item.title,
        item.titleAm,
        item.id,
        item.certificateId,
        item.category,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [products, query, inStockOnly]);

  return (
    <section className="flex flex-col gap-4 rounded-[var(--radius-lg)] border border-border bg-surface p-4 sm:p-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h2 className="font-display text-2xl font-semibold leading-[30px] text-ink">
          {t.seller.productsTitle}
        </h2>

        <div className="flex flex-wrap items-center gap-2">
          <Input
            id="seller-product-search"
            type="search"
            aria-label={t.seller.searchAria}
            placeholder={t.seller.searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            leadingIcon={<Search className="h-4 w-4" aria-hidden="true" />}
            className="h-9 bg-bg py-1.5"
            containerClassName="w-full sm:w-56"
          />

          <button
            type="button"
            aria-pressed={inStockOnly}
            onClick={() => setInStockOnly((prev) => !prev)}
            className={cn(
              'h-9 cursor-pointer rounded-full px-3.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
              inStockOnly
                ? 'bg-verified-soft text-on-verified-soft'
                : 'border border-border bg-surface-muted text-ink hover:border-primary',
            )}
          >
            {t.seller.inStockOnly}
          </button>

          <Button size="sm" onClick={onAddProduct} className="h-9">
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
        <div className="flex flex-col divide-y divide-border">
          {filtered.map((product) => {
            const title = localizeProduct(product, lang).title;
            const isSeeded = staticProductIds.has(product.id);
            return (
              <div
                key={product.id}
                className="flex flex-wrap items-center justify-between gap-4 py-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <img
                    src={product.images[0]}
                    alt={title}
                    className="h-14 w-14 shrink-0 rounded-[var(--radius-sm)] border border-border bg-surface-muted object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-base font-semibold leading-6 text-ink">
                      {title}
                    </p>
                    <p className="truncate font-mono text-xs font-medium text-ink-muted tabular-nums">
                      {product.id} • {product.certificateId}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <span className="font-mono text-sm font-semibold text-ink tabular-nums">
                    ${product.priceUsd}
                  </span>

                  <button
                    type="button"
                    onClick={() => onToggleStock(product.id)}
                    aria-label={`${t.seller.toggleStockAria} ${title}`}
                    className={cn(
                      'inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                      product.inStock
                        ? 'bg-verified-soft text-on-verified-soft'
                        : 'bg-surface-muted text-ink-muted',
                    )}
                  >
                    {product.inStock ? (
                      <ToggleRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <ToggleLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>
                      {product.inStock ? t.seller.inStock : t.seller.outOfStock}
                    </span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="icon"
                      size="iconSm"
                      onClick={() => onViewQrTag(product)}
                      aria-label={`${t.seller.viewQrTagAria} ${title}`}
                      className="bg-surface-muted"
                    >
                      <QrCode className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <Button
                      variant="icon"
                      size="iconSm"
                      onClick={() => onEditProduct(product)}
                      aria-label={`${t.seller.editProductAria} ${title}`}
                      className="bg-surface-muted"
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    {!isSeeded && (
                      <Button
                        variant="icon"
                        size="iconSm"
                        onClick={() => onDeleteProduct(product)}
                        aria-label={`${t.seller.deleteProductAria} ${title}`}
                        className="bg-surface-muted text-ink-muted hover:text-danger"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
