import {
  BadgeCheck,
  LayoutDashboard,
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

  const [activeTab, setActiveTab] = useState<'crafts' | 'story'>('crafts');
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
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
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
      {/* True Full-Bleed Cooperative Banner */}
      <div className="relative h-52 w-full overflow-hidden bg-surface-muted sm:h-72">
        <img
          src={seller.bannerImage}
          alt={shopName}
          className="h-full w-full object-cover"
        />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
        className="relative z-10 mx-auto -mt-10 flex w-full max-w-[1440px] flex-col gap-6 px-4 pb-12 sm:px-6 lg:px-8"
      >
        {/* Overlapping Emblem & Identity Row */}
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-5">
            <span className="inline-flex h-20 w-20 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-border bg-surface text-primary shadow-md">
              <Store className="h-8 w-8" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1.5">
              {seller.verifiedDemo && (
                <div className="inline-flex">
                  <Badge variant="verified" role="status">
                    <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.storefront.verifiedSellerBadge}</span>
                  </Badge>
                </div>
              )}
              <h1 className="font-display text-[28px] font-semibold leading-[34px] tracking-[-0.25px] text-ink md:text-[36px] md:leading-[42px] md:tracking-[-0.5px]">
                {shopName}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink-muted">
            <span>{region}</span>
            <span aria-hidden="true">•</span>
            <span className="font-mono tabular-nums">
              {t.storefront.joinedPrefix} {joinedYear}
            </span>
            <span aria-hidden="true">•</span>
            <span className="font-mono tabular-nums">{craftCountLabel}</span>
            {isOwner && (
              <Button asChild variant="outline" size="sm" className="ml-1">
                <Link to="/seller">
                  <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.storefront.manageDashboard}</span>
                </Link>
              </Button>
            )}
          </div>
        </div>

        {/* Horizontal Underline Tab Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-border">
          <div role="tablist" className="flex items-center gap-8">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'crafts'}
              onClick={() => setActiveTab('crafts')}
              className={cn(
                'cursor-pointer border-b-2 pb-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                activeTab === 'crafts'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-ink-muted hover:text-ink',
              )}
            >
              {t.storefront.craftsTab} ({products.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'story'}
              onClick={() => setActiveTab('story')}
              className={cn(
                'cursor-pointer border-b-2 pb-2.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                activeTab === 'story'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-ink-muted hover:text-ink',
              )}
            >
              {t.storefront.storyTab}
            </button>
          </div>
          <span className="hidden pb-2.5 font-mono text-xs text-ink-muted sm:inline">
            /sellers/{seller.slug}
          </span>
        </div>

        {activeTab === 'story' ? (
          <div className="max-w-3xl py-4">
            <h2 className="font-display text-2xl font-semibold text-ink">
              {t.storefront.storyHeading}
            </h2>
            <p className="mt-3 text-base leading-[28px] text-ink-muted">{story}</p>
          </div>
        ) : (
          <div className="flex flex-col gap-6 pt-1">
            {categories.length > 1 && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory('ALL')}
                  className={cn(
                    'cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold transition-colors',
                    activeCategory === 'ALL'
                      ? 'bg-ink text-surface'
                      : 'bg-surface-muted text-ink hover:bg-border',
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
                      'cursor-pointer rounded-full px-3.5 py-1 text-xs font-semibold transition-colors',
                      activeCategory === key
                        ? 'bg-ink text-surface'
                        : 'bg-surface-muted text-ink hover:bg-border',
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
              <div className="grid grid-cols-1 items-stretch gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToBag={handleAddToBag}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </motion.section>
    </div>
  );
}
