import { CheckCircle2, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useLanguage } from '@/i18n/LanguageContext';
import { getSellerSlugForProduct } from '@/lib/catalog';
import type { Product } from '@/types/manifest';

export interface ProductCardProps {
  readonly product: Product;
  readonly onAddToBag: (product: Product) => void;
}

export function ProductCard({ product, onAddToBag }: ProductCardProps) {
  const { lang, t } = useLanguage();

  const title = lang === 'am' && product.titleAm ? product.titleAm : product.title;
  const origin =
    lang === 'am' && product.originRegionAm
      ? product.originRegionAm
      : product.originRegion;
  const category =
    lang === 'am' && product.categoryAm ? product.categoryAm : product.category;
  const artisanGroup =
    lang === 'am' && product.artisanGroupAm
      ? product.artisanGroupAm
      : product.artisanGroup;
  const sellerSlug = getSellerSlugForProduct(product);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface transition-all duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
      <Link
        to={`/products/${product.slug}`}
        className="block aspect-[4/3] overflow-hidden bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <img
          src={product.images[0]}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.04]"
          loading="lazy"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <Link
            to={`/verify/${product.certificateId}`}
            className="truncate font-mono text-xs font-medium text-ink-muted hover:text-primary tabular-nums"
          >
            {product.certificateId}
          </Link>
          <Badge variant="verifiedCompact" className="shrink-0">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.featured.verifiedBadge}</span>
          </Badge>
        </div>

        <header className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link to={`/products/${product.slug}`}>
              <h3 className="font-display text-xl font-semibold leading-[26px] text-ink transition-colors hover:text-primary">
                {title}
              </h3>
            </Link>
            <p className="mt-0.5 text-sm leading-[22px] text-ink-muted">
              {origin} • {category}
            </p>
            {sellerSlug && (
              <Link
                to={`/sellers/${sellerSlug}`}
                aria-label={`${t.storefront.visitStorefrontAria} ${artisanGroup}`}
                className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Store className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span className="truncate">{artisanGroup}</span>
              </Link>
            )}
          </div>
          <span className="shrink-0 font-mono text-sm font-semibold leading-5 text-ink tabular-nums">
            ${product.priceUsd}
          </span>
        </header>

        <footer className="mt-auto pt-2">
          <Button
            size="full"
            disabled={!product.inStock}
            onClick={() => onAddToBag(product)}
          >
            {product.inStock ? t.featured.addToBag : t.featured.outOfStock}
          </Button>
        </footer>
      </div>
    </article>
  );
}
