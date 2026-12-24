import { ArrowUpDown, Search, X } from 'lucide-react';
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
    <div className="flex flex-col gap-4 border-t border-b border-border py-4 lg:flex-row lg:items-center lg:justify-between">
      {/* Underline Category Tabs */}
      <div
        role="tablist"
        aria-label={t.catalog.allCategory}
        className="flex items-center gap-6 overflow-x-auto pb-1 lg:pb-0"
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
                'shrink-0 cursor-pointer whitespace-nowrap border-b-2 pb-1 text-sm font-semibold transition-colors duration-[120ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                isActive
                  ? 'border-primary text-primary'
                  : 'border-transparent text-ink-muted hover:text-ink',
              )}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Right Inline Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex min-w-0 flex-1 items-center sm:w-64 sm:flex-none">
          <Search
            className="pointer-events-none absolute left-3 h-4 w-4 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id="catalog-search"
            type="search"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder={t.catalog.searchPlaceholder}
            aria-label={t.catalog.searchLabel}
            className="h-9 w-full rounded-[var(--radius-sm)] border border-border bg-surface pl-9 pr-8 text-sm text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label={t.catalog.clearSearchAria}
              className="absolute right-1.5 inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-ink-muted hover:bg-surface-muted hover:text-ink"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <label className="relative inline-flex items-center">
          <span className="sr-only">{t.catalog.sortLabel}</span>
          <ArrowUpDown
            className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-ink-muted"
            aria-hidden="true"
          />
          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as CatalogSort)}
            className="h-9 cursor-pointer appearance-none rounded-[var(--radius-sm)] border border-border bg-surface pl-8 pr-6 text-xs font-semibold text-ink hover:bg-surface-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="featured">{t.catalog.sortFeatured}</option>
            <option value="price_asc">{t.catalog.sortPriceAsc}</option>
            <option value="price_desc">{t.catalog.sortPriceDesc}</option>
          </select>
        </label>

        <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-ink">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => onInStockChange(e.target.checked)}
            className="h-4 w-4 rounded accent-primary"
          />
          <span>{t.catalog.inStockOnly}</span>
        </label>
      </div>
    </div>
  );
}
