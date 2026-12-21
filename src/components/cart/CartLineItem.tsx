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
        'flex gap-3 rounded-[var(--radius-lg)] border border-border bg-surface',
        compact ? 'p-3' : 'flex-col p-4 sm:flex-row sm:items-center sm:gap-4',
      )}
    >
      <Link
        to={`/products/${product.slug}`}
        onClick={onNavigate}
        className={cn(
          'shrink-0 overflow-hidden rounded-[var(--radius-sm)] bg-surface-muted',
          compact ? 'h-16 w-16' : 'h-24 w-full sm:h-24 sm:w-28',
        )}
      >
        <img
          src={product.images[0]}
          alt={copy.title}
          className="h-full w-full object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link
              to={`/products/${product.slug}`}
              onClick={onNavigate}
              className={cn(
                'block truncate font-display font-semibold text-ink hover:text-primary',
                compact ? 'text-base leading-5' : 'text-lg leading-6',
              )}
            >
              {copy.title}
            </Link>
            <p className="mt-0.5 truncate text-xs text-ink-muted">
              {copy.originRegion}
            </p>
            <Link
              to={`/verify/${product.certificateId}`}
              onClick={onNavigate}
              className="mt-0.5 inline-block font-mono text-[11px] font-medium text-primary hover:underline"
            >
              {product.certificateId}
            </Link>
          </div>

          <span className="shrink-0 text-sm font-semibold text-ink tabular-nums">
            ${lineTotal}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <QuantityStepper
            value={quantity}
            min={1}
            max={20}
            size={compact ? 'sm' : 'md'}
            onChange={onQuantityChange}
            label={t.product.quantityLabel}
          />
          <button
            type="button"
            onClick={onRemove}
            aria-label={`${t.cart.removeItemAria}: ${copy.title}`}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] text-ink-muted transition-colors hover:bg-danger-soft hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
