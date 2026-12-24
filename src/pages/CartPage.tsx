import {
  ArrowLeft,
  CheckCircle2,
  FlaskConical,
  QrCode,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { CartLineItem } from '@/components/cart/CartLineItem';
import { CartSummaryPanel } from '@/components/cart/CartSummaryPanel';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { useCart } from '@/hooks/useCart';
import { useLanguage } from '@/i18n/LanguageContext';
import { getProductById } from '@/lib/catalog';

export interface CartPageProps {
  readonly className?: string;
}

export function CartPage({ className }: CartPageProps) {
  const { t } = useLanguage();
  const {
    items,
    totalCount,
    subtotalUsd,
    lastOrder,
    updateQuantity,
    removeItem,
    clearCart,
    openInquiry,
    clearLastOrder,
  } = useCart();

  const handleClearBag = () => {
    clearCart();
    toast(t.cart.clearedToast);
  };

  return (
    <div className={className}>
      <section className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
          className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 sm:mb-8"
        >
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-[32px] font-semibold leading-[38px] tracking-[-0.5px] text-ink sm:text-[36px] sm:leading-[42px]">
              {t.cart.title}
            </h1>
            <Badge variant="demo">
              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.cart.demoPill}</span>
            </Badge>
          </div>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.cart.continueBrowsing}</span>
          </Link>
        </motion.header>

        {items.length === 0 && lastOrder ? (
          <div className="mx-auto max-w-xl rounded-[var(--radius-lg)] border border-verified/30 bg-surface p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-verified-soft text-on-verified-soft">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
              {t.cart.confirmedTitle}
            </h2>
            <div className="mt-3 inline-flex rounded-[var(--radius-sm)] border border-border bg-surface-muted px-4 py-1.5 font-mono text-sm font-medium text-ink tabular-nums">
              {t.cart.confirmedRefLabel}: {lastOrder.referenceId}
            </div>
            <p className="mt-3 text-sm leading-[22px] text-ink-muted">
              {t.cart.confirmedBody}
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild variant="secondary">
                <Link to="/verify">
                  <QrCode className="h-4 w-4" aria-hidden="true" />
                  <span>{t.cart.verifyCta}</span>
                </Link>
              </Button>
              <Button asChild>
                <Link to="/catalog" onClick={clearLastOrder}>
                  {t.cart.confirmedAgainCta}
                </Link>
              </Button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <EmptyState
            icon={<ShoppingBag className="h-6 w-6" aria-hidden="true" />}
            title={t.cart.emptyTitle}
            description={t.cart.emptyBody}
            actions={
              <>
                <Button asChild>
                  <Link to="/catalog">{t.cart.browseCta}</Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link to="/verify">
                    <QrCode className="h-4 w-4" aria-hidden="true" />
                    <span>{t.cart.verifyCta}</span>
                  </Link>
                </Button>
              </>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-7">
              <div className="divide-y divide-border border-b border-border">
                {items.map((entry) => {
                  const product = getProductById(entry.productId);
                  if (!product) return null;
                  return (
                    <CartLineItem
                      key={entry.productId}
                      product={product}
                      quantity={entry.quantity}
                      onQuantityChange={(qty) => updateQuantity(entry.productId, qty)}
                      onRemove={() => removeItem(entry.productId)}
                    />
                  );
                })}
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleClearBag}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-ink-muted transition-colors hover:text-danger"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.cart.clearBag}</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <CartSummaryPanel
                subtotalUsd={subtotalUsd}
                totalCount={totalCount}
                onProceed={openInquiry}
              />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
