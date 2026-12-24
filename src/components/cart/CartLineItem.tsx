import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { useLanguage } from '@/i18n/LanguageContext';
import { localizeProduct } from '@/lib/catalog';
import { cn } from '@/lib/utils';
import type { Product } from '@/types/manifest';

export interface CartLineItemProps {
  readonly product: Product;
  readonly quantity: number;
  readonly compact?: boolean;
  readonly onQuantityChange: (nextQty: number) => void;
  readonly onRemove: () => void;
  readonly onNavigate?: () => void;
}

export function CartLineItem({
  product,
  quantity,
  compact = false,
  onQuantityChange,
  onRemove,
  onNavigate,
}: CartLineItemProps) {
  const { lang, t } = useLanguage();
  const copy = localizeProduct(product, lang);
  const lineTotal = product.priceUsd * quantity;

  return (
    <article
      className={cn(
        'flex gap-4',
        compact
          ? 'rounded-[var(--radius-md)] border border-border bg-surface p-3'
          : 'flex-col py-5 sm:flex-row sm:items-center sm:justify-between',
      )}
    >
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <Link
          to={`/products/${product.slug}`}
          onClick={onNavigate}
          className={cn(
            'shrink-0 overflow-hidden rounded-[var(--radius-sm)] bg-surface-muted',
            compact ? 'h-16 w-16' : 'h-20 w-24',
          )}
        >
          <img
            src={product.images[0]}
            alt={copy.title}
            className="h-full w-full object-cover"
          />
        </Link>

        <div className="min-w-0 flex-1">
          <Link
            to={`/products/${product.slug}`}
            onClick={onNavigate}
            className={cn(
              'block truncate font-semibold text-ink hover:text-primary',
              compact ? 'text-sm leading-5' : 'text-base leading-6',
            )}
          >
            {copy.title}
          </Link>
          <p className="mt-0.5 truncate text-xs text-ink-muted">
            {copy.artisanGroup} • {copy.originRegion}
          </p>
          <Link
            to={`/verify/${product.certificateId}`}
            onClick={onNavigate}
            className="mt-0.5 inline-block font-mono text-xs font-medium text-primary hover:underline tabular-nums"
          >
            {product.certificateId}
          </Link>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 sm:justify-end">
        <QuantityStepper
          value={quantity}
          min={1}
          max={20}
          size="sm"
          onChange={onQuantityChange}
          label={t.product.quantityLabel}
        />

        <span className="w-16 text-right font-mono text-base font-semibold text-ink tabular-nums">
          ${lineTotal}
        </span>

        <button
          type="button"
          onClick={onRemove}
          aria-label={`${t.cart.removeItemAria}: ${copy.title}`}
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-ink-muted transition-colors hover:bg-danger-soft hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
