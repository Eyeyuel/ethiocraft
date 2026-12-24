import { BadgeCheck, Store } from 'lucide-react';
import { Link } from 'react-router-dom';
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
  const artisanGroup =
    lang === 'am' && product.artisanGroupAm
      ? product.artisanGroupAm
      : product.artisanGroup;
  const sellerSlug = getSellerSlugForProduct(product);

  return (
    <article className="group flex h-full flex-col gap-3">
      <Link
        to={`/products/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <img
          src={product.images[0]}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          loading="lazy"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-surface/95 px-2.5 py-1 text-[11px] font-semibold text-verified backdrop-blur-sm">
          <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{t.featured.verifiedBadge}</span>
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-2">
        <header className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={`/products/${product.slug}`}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <h3 className="text-base font-semibold leading-6 text-ink transition-colors hover:text-primary">
                {title}
              </h3>
            </Link>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs leading-[18px] text-ink-muted">
              {sellerSlug ? (
                <Link
                  to={`/sellers/${sellerSlug}`}
                  aria-label={`${t.storefront.visitStorefrontAria} ${artisanGroup}`}
                  className="inline-flex max-w-full items-center gap-1 font-medium text-ink-muted transition-colors hover:text-primary hover:underline"
                >
                  <Store className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span className="truncate">{artisanGroup}</span>
                </Link>
              ) : (
                <span className="truncate">{artisanGroup}</span>
              )}
              <span aria-hidden="true">•</span>
              <span className="truncate">{origin}</span>
            </div>
          </div>

          <span className="shrink-0 font-mono text-base font-semibold leading-6 text-ink tabular-nums">
            ${product.priceUsd}
          </span>
        </header>

        <footer className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-2">
          <Link
            to={`/verify/${product.certificateId}`}
            className="truncate font-mono text-xs font-medium text-ink-muted transition-colors hover:text-primary tabular-nums"
          >
            {product.certificateId}
          </Link>

          <button
            type="button"
            disabled={!product.inStock}
            onClick={() => onAddToBag(product)}
            className="shrink-0 cursor-pointer text-xs font-semibold text-primary transition-colors hover:underline disabled:cursor-not-allowed disabled:text-ink-muted disabled:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {product.inStock ? `+ ${t.featured.addToBag}` : t.featured.outOfStock}
          </button>
        </footer>
      </div>
    </article>
  );
}
