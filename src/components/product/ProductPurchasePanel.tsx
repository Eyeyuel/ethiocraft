import { CheckCircle2, ShieldCheck, ShoppingBag } from 'lucide-react';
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

  const verifyPath = certificate
    ? buildVerifyPath(product.certificateId, getShortHash(certificate.payloadSha256))
    : buildVerifyPath(product.certificateId);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="verified" role="status">
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.featured.verifiedBadge}</span>
        </Badge>
        <span className="font-mono text-xs font-medium text-ink-muted">
          {t.product.skuLabel}: {product.id}
        </span>
        <span className="text-border" aria-hidden="true">
          •
        </span>
        <span className="font-mono text-xs font-medium text-ink">
          {product.certificateId}
        </span>
      </div>

      <div>
        <h1 className="font-display text-[28px] font-semibold leading-[34px] tracking-[-0.5px] text-ink sm:text-[36px] sm:leading-[42px]">
          {copy.title}
        </h1>
        <p className="mt-1 text-sm leading-[22px] text-ink-muted">
          {sellerSlug ? (
            <Link
              to={`/sellers/${sellerSlug}`}
              className="font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {copy.artisanGroup}
            </Link>
          ) : (
            copy.artisanGroup
          )}{' '}
          • {copy.originRegion}
        </p>
      </div>

      <div className="flex items-baseline gap-3">
        <span className="font-display text-3xl font-semibold text-ink tabular-nums">
          ${product.priceUsd}
        </span>
        <span className="text-xs font-semibold text-ink-muted">{product.currency}</span>
        <span
          className={
            product.inStock
              ? 'text-xs font-semibold text-verified'
              : 'text-xs font-semibold text-danger'
          }
        >
          • {product.inStock ? t.product.inStock : t.product.outOfStock}
        </span>
      </div>

      {copy.description && (
        <p className="max-w-prose text-sm leading-[22px] text-ink-muted sm:text-base sm:leading-[26px]">
          {copy.description}
        </p>
      )}

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-semibold text-ink-muted">
          {t.product.materialsLabel}
        </span>
        <div className="flex flex-wrap gap-2">
          {copy.materials.map((material) => (
            <span
              key={material}
              className="rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-medium text-ink"
            >
              {material}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-2">
        {product.inStock && (
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-ink">
              {t.product.quantityLabel}
            </span>
            <QuantityStepper
              value={quantity}
              onChange={setQuantity}
              label={t.product.quantityLabel}
            />
          </div>
        )}

        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Button
            size="default"
            disabled={!product.inStock}
            onClick={() => onAddToBag(product, quantity)}
            className="flex-1"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>{product.inStock ? t.product.addToBag : t.product.outOfStock}</span>
          </Button>

          <Button asChild variant="secondary" className="flex-1">
            <Link to={verifyPath}>
              <ShieldCheck className="h-4 w-4 text-verified" aria-hidden="true" />
              <span>{t.product.verifyAuthenticity}</span>
            </Link>
          </Button>
        </div>
      </div>

      {certificate && (
        <dl className="grid grid-cols-2 gap-3 rounded-[var(--radius-lg)] border border-border bg-surface p-4 text-xs sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-2">
            <dt className="font-semibold text-ink-muted">{t.product.issuerLabel}</dt>
            <dd className="mt-0.5 text-ink">{certificate.issuer}</dd>
          </div>
          <div>
            <dt className="font-semibold text-ink-muted">{t.product.batchLabel}</dt>
            <dd className="mt-0.5 font-mono font-medium text-ink">
              {certificate.batchCode}
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-ink-muted">{t.product.issuedLabel}</dt>
            <dd className="mt-0.5 font-mono font-medium text-ink tabular-nums">
              {certificate.issuedAt}
            </dd>
          </div>
          <div className="col-span-2 border-t border-border pt-2 sm:col-span-4">
            <dt className="font-semibold text-ink-muted">{t.product.digestLabel}</dt>
            <dd className="mt-0.5 font-mono font-medium text-ink tabular-nums">
              {formatShortDigest(certificate.payloadSha256)}
            </dd>
          </div>
        </dl>
      )}
    </div>
  );
}
