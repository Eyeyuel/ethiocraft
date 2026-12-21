import { FlaskConical, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CartLineItem } from '@/components/cart/CartLineItem';
import { Badge } from '@/components/ui/Badge';
import { Banner } from '@/components/ui/Banner';
import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent } from '@/components/ui/Dialog';
import { useCart } from '@/hooks/useCart';
import { useLanguage } from '@/i18n/LanguageContext';
import { getProductById } from '@/lib/catalog';

export interface CartDrawerProps {
  readonly className?: string;
}

export function CartDrawer({ className }: CartDrawerProps) {
  const { t } = useLanguage();
  const {
    items,
    totalCount,
    subtotalUsd,
    isDrawerOpen,
    closeDrawer,
    openInquiry,
    updateQuantity,
    removeItem,
  } = useCart();

  return (
    <Dialog
      open={isDrawerOpen}
      onOpenChange={(open) => {
        if (!open) closeDrawer();
      }}
    >
      <DialogContent
        variant="drawer"
        title={t.cart.title}
        closeAriaLabel={t.cart.closeDrawerAria}
        className={className}
        headerExtra={
          <Badge variant="numeric" ariaHidden>
            {totalCount}
          </Badge>
        }
      >
        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-surface-muted text-ink-muted">
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-ink">
                {t.cart.emptyTitle}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">{t.cart.emptyBody}</p>
            </div>
            <div className="flex flex-col gap-2">
              <Button asChild>
                <Link to="/catalog" onClick={closeDrawer}>
                  {t.cart.browseCta}
                </Link>
              </Button>
              <Button asChild variant="secondary">
                <Link to="/verify" onClick={closeDrawer}>
                  {t.cart.verifyCta}
                </Link>
              </Button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {items.map((entry) => {
                const product = getProductById(entry.productId);
                if (!product) return null;
                return (
                  <CartLineItem
                    key={entry.productId}
                    product={product}
                    quantity={entry.quantity}
                    compact
                    onQuantityChange={(qty) => updateQuantity(entry.productId, qty)}
                    onRemove={() => removeItem(entry.productId)}
                    onNavigate={closeDrawer}
                  />
                );
              })}
            </div>

            <div className="space-y-3 border-t border-border bg-surface p-4">
              <Banner
                variant="warning"
                icon={<FlaskConical className="h-4 w-4" aria-hidden="true" />}
                className="py-2.5"
              >
                <span className="font-semibold">{t.cart.demoPill}</span>
              </Banner>

              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-muted">{t.cart.subtotalLabel}</span>
                <span className="font-display text-xl font-semibold text-ink tabular-nums">
                  ${subtotalUsd} USD
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <Button size="full" onClick={openInquiry}>
                  {t.cart.proceedCta}
                </Button>
                <Button asChild variant="secondary" size="full">
                  <Link to="/cart" onClick={closeDrawer}>
                    {t.cart.viewFullBag}
                  </Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
