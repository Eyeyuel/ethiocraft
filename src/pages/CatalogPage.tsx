import { RotateCcw, SearchX } from 'lucide-react';
import { motion } from 'motion/react';
import { useCallback, useMemo } from 'react';
import { toast } from 'sonner';
import { ProductCard } from '@/components/ProductCard';
import {
  CatalogToolbar,
  type CatalogCategoryOption,
} from '@/components/catalog/CatalogToolbar';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { useCart } from '@/hooks/useCart';
import { useCatalogFilter } from '@/hooks/useCatalogFilter';
import { useSellerStore } from '@/hooks/useSellerStore';
import { useLanguage } from '@/i18n/LanguageContext';
import { getAllProducts, localizeProduct } from '@/lib/catalog';
import type { Product } from '@/types/manifest';

export interface CatalogPageProps {
  readonly className?: string;
}

export function CatalogPage({ className }: CatalogPageProps) {
  const { lang, t } = useLanguage();
  const { addItem } = useCart();
  const { version } = useSellerStore();
  const {
    allCategoryValue,
    query,
    category,
    inStockOnly,
    sort,
    filteredProducts,
    setQuery,
    setCategory,
    setInStockOnly,
    setSort,
    resetFilters,
  } = useCatalogFilter();

  const categories = useMemo<CatalogCategoryOption[]>(() => {
    void version;
    const map = new Map<string, string>();
    for (const product of getAllProducts()) {
      if (!map.has(product.category)) {
        map.set(product.category, localizeProduct(product, lang).category);
      }
    }
    return [
      { value: allCategoryValue, label: t.catalog.allCategory },
      ...Array.from(map.entries()).map(([value, label]) => ({ value, label })),
    ];
  }, [allCategoryValue, lang, t.catalog.allCategory, version]);

  const handleAddToBag = useCallback(
    (product: Product) => {
      const added = addItem(product.id);
      if (!added) return;
      const copy = localizeProduct(product, lang);
      toast.success(t.featured.addedToast, {
        description: `${copy.title} • ${product.certificateId}`,
      });
    },
    [addItem, lang, t.featured.addedToast],
  );

  const countLabel =
    filteredProducts.length === 1
      ? `1 ${t.catalog.itemCountSingle}`
      : `${filteredProducts.length} ${t.catalog.itemsCount}`;

  return (
    <div className={className}>
      <section className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
          className="mb-6 flex flex-col justify-between gap-2 sm:mb-8 sm:flex-row sm:items-end"
        >
          <div>
            <h1 className="font-display text-[32px] font-semibold leading-[38px] tracking-[-0.5px] text-ink sm:text-[36px] sm:leading-[42px]">
              {t.catalog.title}
            </h1>
            <p className="mt-1 max-w-2xl text-sm leading-[22px] text-ink-muted sm:text-base sm:leading-[26px]">
              {t.catalog.subtitle}
            </p>
          </div>
          <span className="shrink-0 font-mono text-xs font-medium uppercase tracking-wide text-ink-muted tabular-nums">
            {countLabel}
          </span>
        </motion.header>

        <div className="mb-6 sm:mb-8">
          <CatalogToolbar
            query={query}
            category={category}
            categories={categories}
            inStockOnly={inStockOnly}
            sort={sort}
            onQueryChange={setQuery}
            onCategoryChange={setCategory}
            onInStockChange={setInStockOnly}
            onSortChange={setSort}
          />
        </div>

        {filteredProducts.length === 0 ? (
          <EmptyState
            icon={<SearchX className="h-6 w-6" aria-hidden="true" />}
            title={t.catalog.emptyTitle}
            description={t.catalog.emptyBody}
            actions={
              <Button variant="secondary" onClick={resetFilters}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{t.catalog.resetFilters}</span>
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 items-stretch gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.36,
                  delay: Math.min(index * 0.055, 0.28),
                  ease: [0.2, 0, 0, 1],
                }}
                className="h-full"
              >
                <ProductCard product={product} onAddToBag={handleAddToBag} />
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
