import {
  BadgeCheck,
  LayoutDashboard,
  MapPin,
  Package,
  Store,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useCallback, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ProductCard } from '@/components/ProductCard';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { useSellerStore } from '@/hooks/useSellerStore';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  getProductsBySeller,
  getSellerBySlug,
  localizeProduct,
} from '@/lib/catalog';
import { cn } from '@/lib/utils';
import type { Product } from '@/types/manifest';

export interface SellerStorefrontPageProps {
  readonly className?: string;
}

export function SellerStorefrontPage({ className }: SellerStorefrontPageProps) {
  const { slug = '' } = useParams();
  const { lang, t } = useLanguage();
  const { addItem } = useCart();
  const { currentUser } = useAuth();
  const { version } = useSellerStore();

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const seller = useMemo(() => {
    void version;
    return slug ? getSellerBySlug(slug) : undefined;
  }, [slug, version]);

  const products = useMemo(() => {
    void version;
    return slug ? getProductsBySeller(slug) : [];
  }, [slug, version]);

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const item of products) {
      const label = localizeProduct(item, lang).category;
      if (!map.has(item.category)) {
        map.set(item.category, label);
      }
    }
    return Array.from(map.entries());
  }, [products, lang]);

  const activeCategory = useMemo(() => {
    if (selectedCategory === 'ALL') return 'ALL';
    return products.some((p) => p.category === selectedCategory)
      ? selectedCategory
      : 'ALL';
  }, [selectedCategory, products]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'ALL') return products;
    return products.filter((item) => item.category === activeCategory);
  }, [products, activeCategory]);

  const handleAddToBag = useCallback(
    (product: Product) => {
      const added = addItem(product.id, 1);
      if (!added) return;
      const copy = localizeProduct(product, lang);
      toast.success(t.featured.addedToast, {
        description: `${copy.title} • ${product.certificateId}`,
      });
    },
    [addItem, lang, t.featured.addedToast],
  );

  if (!seller) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <EmptyState
          icon={<Store className="h-6 w-6" aria-hidden="true" />}
          title={t.storefront.notFoundTitle}
          description={t.storefront.notFoundBody}
          actions={
            <>
              <Button asChild>
                <Link to="/catalog">{t.storefront.backToCatalog}</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link to="/">{t.nav.home}</Link>
              </Button>
            </>
          }
        />
      </div>
    );
  }

  const shopName =
    lang === 'am' && seller.shopNameAm ? seller.shopNameAm : seller.shopName;
  const region =
    lang === 'am' && seller.regionAm ? seller.regionAm : seller.region;
  const story =
    lang === 'am' && seller.storyAm ? seller.storyAm : seller.story;
  const joinedYear = seller.joinedAt.slice(0, 4);
  const craftCountLabel = `${products.length} ${
    products.length === 1 ? t.storefront.craftSingular : t.storefront.craftPlural
  }`;
  const isOwner = currentUser?.sellerSlug === seller.slug;

  return (
    <div className={className}>
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:space-y-8 sm:px-6 sm:py-8">
        {/* Banner + Overlapping Cooperative Emblem */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col"
        >
          <div className="h-44 overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface-muted sm:h-64">
            <img
              src={seller.bannerImage}
              alt={shopName}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="relative z-10 -mt-8 flex flex-col justify-between gap-4 px-2 sm:-mt-10 sm:px-6 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-4">
              <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-[var(--radius-lg)] border-2 border-border bg-surface text-primary sm:h-20 sm:w-20">
                <Store className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1.5 sm:pt-2">
                {seller.verifiedDemo && (
                  <div className="inline-flex">
                    <Badge variant="verified" role="status">
                      <BadgeCheck
                        className="h-3.5 w-3.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{t.storefront.verifiedSellerBadge}</span>
                    </Badge>
                  </div>
                )}
                <h1 className="font-display text-[26px] font-semibold leading-[32px] tracking-[-0.25px] text-ink md:text-[36px] md:leading-[42px] md:tracking-[-0.5px]">
                  {shopName}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-ink">
                <MapPin
                  className="h-3.5 w-3.5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{region}</span>
              </span>
              <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-medium text-ink tabular-nums">
                {t.storefront.joinedPrefix} {joinedYear}
              </span>
              <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs font-medium text-ink tabular-nums">
                {craftCountLabel}
              </span>
              {isOwner && (
                <Button asChild variant="secondary" size="sm">
                  <Link to="/seller">
                    <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.storefront.manageDashboard}</span>
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </motion.section>

        {/* Cooperative Story */}
        <section className="rounded-[var(--radius-lg)] border border-border bg-surface p-5 sm:p-6">
          <h2 className="font-display text-xl font-semibold leading-[26px] text-ink">
            {t.storefront.storyHeading}
          </h2>
          <p className="mt-2 max-w-prose text-sm leading-[24px] text-ink-muted sm:text-base sm:leading-[26px]">
            {story}
          </p>
        </section>

        {/* Category Filter Chips + Product Grid */}
        <section className="flex flex-col gap-5">
          {categories.length > 1 && (
            <div
              role="group"
              aria-label={t.catalog.searchLabel}
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                onClick={() => setSelectedCategory('ALL')}
                className={cn(
                  'cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-[120ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  activeCategory === 'ALL'
                    ? 'bg-primary text-primary-ink'
                    : 'border border-border bg-surface-muted text-ink hover:border-primary',
                )}
              >
                {t.storefront.allCraftsFilter} ({products.length})
              </button>
              {categories.map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedCategory(key)}
                  className={cn(
                    'cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-[120ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    activeCategory === key
                      ? 'bg-primary text-primary-ink'
                      : 'border border-border bg-surface-muted text-ink hover:border-primary',
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <EmptyState
              icon={<Package className="h-6 w-6" aria-hidden="true" />}
              title={t.storefront.emptyCraftsTitle}
              description={t.storefront.emptyCraftsBody}
              actions={
                <Button asChild variant="secondary">
                  <Link to="/catalog">{t.storefront.backToCatalog}</Link>
                </Button>
              }
            />
          ) : (
            <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToBag={handleAddToBag}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
