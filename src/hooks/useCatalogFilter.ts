import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSellerStore } from '@/hooks/useSellerStore';
import { getAllProducts } from '@/lib/catalog';
import type { Product } from '@/types/manifest';

export type CatalogSort = 'featured' | 'price_asc' | 'price_desc';

const ALL_CATEGORY = 'all';

function isValidSort(raw: string | null): raw is CatalogSort {
  return raw === 'featured' || raw === 'price_asc' || raw === 'price_desc';
}

export function useCatalogFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { version } = useSellerStore();

  const query = searchParams.get('q') ?? '';
  const category = searchParams.get('category') ?? ALL_CATEGORY;
  const inStockOnly = searchParams.get('stock') === 'in';
  const rawSort = searchParams.get('sort');
  const sort: CatalogSort = isValidSort(rawSort) ? rawSort : 'featured';

  const updateParams = useCallback(
    (mutate: (next: URLSearchParams) => void) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          mutate(next);
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  const setQuery = useCallback(
    (value: string) => {
      updateParams((next) => {
        if (value.trim()) {
          next.set('q', value);
        } else {
          next.delete('q');
        }
      });
    },
    [updateParams],
  );

  const setCategory = useCallback(
    (value: string) => {
      updateParams((next) => {
        if (value && value !== ALL_CATEGORY) {
          next.set('category', value);
        } else {
          next.delete('category');
        }
      });
    },
    [updateParams],
  );

  const setInStockOnly = useCallback(
    (value: boolean) => {
      updateParams((next) => {
        if (value) {
          next.set('stock', 'in');
        } else {
          next.delete('stock');
        }
      });
    },
    [updateParams],
  );

  const setSort = useCallback(
    (value: CatalogSort) => {
      updateParams((next) => {
        if (value !== 'featured') {
          next.set('sort', value);
        } else {
          next.delete('sort');
        }
      });
    },
    [updateParams],
  );

  const resetFilters = useCallback(() => {
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  const filteredProducts = useMemo<Product[]>(() => {
    void version;
    const all = getAllProducts();
    const q = query.trim().toLowerCase();

    const matched = all.filter((item) => {
      if (category !== ALL_CATEGORY && item.category !== category) return false;
      if (inStockOnly && !item.inStock) return false;
      if (!q) return true;

      const haystack = [
        item.title,
        item.titleAm,
        item.category,
        item.categoryAm,
        item.originRegion,
        item.originRegionAm,
        item.artisanGroup,
        item.artisanGroupAm,
        item.certificateId,
        item.id,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });

    if (sort === 'price_asc') {
      return [...matched].sort((a, b) => a.priceUsd - b.priceUsd);
    }
    if (sort === 'price_desc') {
      return [...matched].sort((a, b) => b.priceUsd - a.priceUsd);
    }

    return [...matched].sort((a, b) => {
      const featDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      if (featDiff !== 0) return featDiff;
      return Number(b.inStock) - Number(a.inStock);
    });
  }, [category, inStockOnly, query, sort, version]);

  const hasActiveFilters =
    query.trim().length > 0 || category !== ALL_CATEGORY || inStockOnly;

  return {
    allCategoryValue: ALL_CATEGORY,
    query,
    category,
    inStockOnly,
    sort,
    hasActiveFilters,
    filteredProducts,
    setQuery,
    setCategory,
    setInStockOnly,
    setSort,
    resetFilters,
  };
}
