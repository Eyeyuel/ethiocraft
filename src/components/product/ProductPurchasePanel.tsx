import { BadgeCheck, ScanLine } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { useLanguage } from '@/i18n/LanguageContext';
import { getSellerSlugForProduct, localizeProduct } from '@/lib/catalog';
import { buildVerifyPath, formatShortDigest, getShortHash } from '@/lib/verify';
import type { Certificate, Product } from '@/types/manifest';

export interface ProductPurchasePanelProps {
  readonly product: Product;
  readonly certificate?: Certificate;
  readonly onAddToBag: (product: Product, quantity: number) => void;
}

export function ProductPurchasePanel({
  product,
  certificate,
  onAddToBag,
}: ProductPurchasePanelProps) {
  const { lang, t } = useLanguage();
  const copy = localizeProduct(product, lang);
  const sellerSlug = getSellerSlugForProduct(product);
  const [quantity, setQuantity] = useState(1);

  const hasStockQty = typeof product.stockQuantity === 'number';
  const stockQty = product.stockQuantity ?? 0;
  const isLowStock = product.inStock && hasStockQty && stockQty > 0 && stockQty <= 3;

  const verifyPath = certificate
    ? buildVerifyPath(product.certificateId, getShortHash(certificate.payloadSha256))
    : buildVerifyPath(product.certificateId);

  return (
    <aside className="flex flex-col gap-6 lg:sticky lg:top-24">
      <div className="flex flex-col gap-2.5 border-b border-border pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="verified" role="status">
            <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.featured.verifiedBadge}</span>
          </Badge>
          <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
            {product.id}
          </span>
        </div>

        <h1 className="font-display text-[28px] font-semibold leading-[34px] tracking-[-0.5px] text-ink sm:text-[36px] sm:leading-[42px]">
          {copy.title}
        </h1>

        <p className="text-sm font-semibold text-ink-muted">
          {sellerSlug ? (
            <Link
              to={`/sellers/${sellerSlug}`}
              className="text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {copy.artisanGroup} • {copy.originRegion} →
            </Link>
          ) : (
            <span>
              {copy.artisanGroup} • {copy.originRegion}
            </span>
          )}
        </p>

        <div className="flex flex-wrap items-baseline gap-3 pt-1">
          <span className="font-mono text-2xl font-semibold text-ink tabular-nums">
            ${product.priceUsd} {product.currency}
          </span>
          <span
            className={
              !product.inStock
                ? 'text-xs font-semibold text-danger'
                : isLowStock
                  ? 'rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-on-accent-soft tabular-nums'
                  : 'text-xs font-semibold text-verified tabular-nums'
            }
          >
            {!product.inStock
              ? t.product.outOfStock
              : isLowStock
                ? `${stockQty} ${t.product.lowStockLeft} • ${t.product.lowStock}`
                : hasStockQty
                  ? `${stockQty} ${t.product.inStockCount}`
                  : t.product.inStock}
          </span>
        </div>
      </div>

      {copy.description && (
        <p className="max-w-prose text-sm leading-[22px] text-ink-muted sm:text-base sm:leading-[26px]">
          {copy.description}
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        {copy.materials.map((material) => (
          <span
            key={material}
            className="rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-ink"
          >
            {material}
          </span>
        ))}
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2.5">
          {product.inStock && (
            <QuantityStepper
              value={quantity}
              max={hasStockQty && stockQty > 0 ? stockQty : 20}
              onChange={setQuantity}
              label={t.product.quantityLabel}
            />
          )}
          <Button
            size="default"
            disabled={!product.inStock}
            onClick={() => onAddToBag(product, quantity)}
            className="h-11 flex-1 rounded-[var(--radius-sm)]"
          >
            {product.inStock ? t.product.addToBag : t.product.outOfStock}
          </Button>
        </div>

        <Button
          asChild
          variant="outline"
          className="h-11 w-full rounded-[var(--radius-sm)]"
        >
          <Link to={verifyPath}>
            <ScanLine className="h-[18px] w-[18px]" aria-hidden="true" />
            <span>{t.product.verifyAuthenticity}</span>
          </Link>
        </Button>
      </div>

      {/* Unboxed Cryptographic Provenance Strip */}
      {certificate && (
        <div className="flex flex-col gap-2 border-t border-border pt-5">
          <span className="text-xs font-semibold text-ink-muted">
            {t.product.digestLabel}
          </span>
          <div className="flex items-center justify-between gap-2 font-mono text-xs tabular-nums">
            <span className="font-medium text-ink">{product.certificateId}</span>
            <span className="text-ink-muted">{certificate.batchCode}</span>
          </div>
          <p className="break-all font-mono text-xs text-ink-muted tabular-nums">
            sha256: {formatShortDigest(certificate.payloadSha256)} •{' '}
            {certificate.issuedAt}
          </p>
          <p className="text-xs text-ink-muted">{certificate.issuer}</p>
        </div>
      )}
    </aside>
  );
}
