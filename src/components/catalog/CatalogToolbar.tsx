import { ArrowUpDown, Check, Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import { Input } from '@/components/ui/Input';
import type { CatalogSort } from '@/hooks/useCatalogFilter';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';

export interface CatalogCategoryOption {
  readonly value: string;
  readonly label: string;
}

export interface CatalogToolbarProps {
  readonly query: string;
  readonly category: string;
  readonly categories: readonly CatalogCategoryOption[];
  readonly inStockOnly: boolean;
  readonly sort: CatalogSort;
  readonly onQueryChange: (value: string) => void;
  readonly onCategoryChange: (value: string) => void;
  readonly onInStockChange: (value: boolean) => void;
  readonly onSortChange: (value: CatalogSort) => void;
}

export function CatalogToolbar({
  query,
  category,
  categories,
  inStockOnly,
  sort,
  onQueryChange,
  onCategoryChange,
  onInStockChange,
  onSortChange,
}: CatalogToolbarProps) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-4 rounded-[var(--radius-lg)] border border-border bg-surface p-4 sm:p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <Input
          id="catalog-search"
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={t.catalog.searchPlaceholder}
          aria-label={t.catalog.searchLabel}
          containerClassName="flex-1"
          leadingIcon={<Search className="h-[18px] w-[18px]" aria-hidden="true" />}
          trailingSlot={
            query ? (
              <button
                type="button"
                onClick={() => onQueryChange('')}
                aria-label={t.catalog.clearSearchAria}
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : undefined
          }
        />

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={inStockOnly}
            onClick={() => onInStockChange(!inStockOnly)}
            className={cn(
              'inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[var(--radius-sm)] border px-3 text-xs font-semibold transition-colors duration-[120ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
              inStockOnly
                ? 'border-verified/40 bg-verified-soft text-on-verified-soft'
                : 'border-border bg-surface text-ink-muted hover:bg-surface-muted hover:text-ink',
            )}
          >
            {inStockOnly && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
            <span>{t.catalog.inStockOnly}</span>
          </button>

          <label className="relative inline-flex items-center">
            <span className="sr-only">{t.catalog.sortLabel}</span>
            <ArrowUpDown
              className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-ink-muted"
              aria-hidden="true"
            />
            <select
              value={sort}
              onChange={(e) => onSortChange(e.target.value as CatalogSort)}
              className="h-10 cursor-pointer appearance-none rounded-[var(--radius-sm)] border border-border bg-surface pl-8 pr-7 text-xs font-semibold text-ink transition-colors hover:bg-surface-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="featured">{t.catalog.sortFeatured}</option>
              <option value="price_asc">{t.catalog.sortPriceAsc}</option>
              <option value="price_desc">{t.catalog.sortPriceDesc}</option>
            </select>
          </label>
        </div>
      </div>

      <div
        role="tablist"
        aria-label={t.catalog.allCategory}
        className="-mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1"
      >
        {categories.map((cat) => {
          const isActive = category === cat.value;
          return (
            <button
              key={cat.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onCategoryChange(cat.value)}
              className={cn(
                'relative shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-[120ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                isActive
                  ? 'text-primary-ink'
                  : 'border border-border bg-surface-muted text-on-surface-muted hover:border-primary/40',
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="catalog-category-pill"
                  transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  className="absolute inset-0 rounded-full bg-primary"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
