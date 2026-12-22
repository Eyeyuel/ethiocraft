import { CheckCircle2, FlaskConical, QrCode } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent } from '@/components/ui/Dialog';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { useOrders } from '@/hooks/useOrders';
import { useLanguage } from '@/i18n/LanguageContext';
import { getProductById, getSellerSlugForProduct } from '@/lib/catalog';
import {
  demoInquirySchema,
  type DemoOrderConfirmation,
} from '@/lib/orderSchema';
import type { DemoOrderItem } from '@/types/demo';

export interface DemoInquiryModalProps {
  readonly className?: string;
}

type FieldErrors = Partial<Record<'fullName' | 'email' | 'cityRegion', string>>;

interface InquiryFormBodyProps {
  readonly defaultName: string;
  readonly defaultEmail: string;
  readonly onCancel: () => void;
  readonly onConfirmed: (confirmation: DemoOrderConfirmation) => void;
}

function InquiryFormBody({
  defaultName,
  defaultEmail,
  onCancel,
  onConfirmed,
}: InquiryFormBodyProps) {
  const { t } = useLanguage();
  const { currentUser } = useAuth();
  const { items, submitDemoOrder, subtotalUsd, totalCount } = useCart();
  const { createOrder } = useOrders();

  const [fullName, setFullName] = useState(defaultName);
  const [email, setEmail] = useState(defaultEmail);
  const [cityRegion, setCityRegion] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = demoInquirySchema.safeParse({
      fullName,
      email,
      cityRegion,
      note: note.trim() || undefined,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === 'fullName') nextErrors.fullName = t.inquiry.errorName;
        if (key === 'email') nextErrors.email = t.inquiry.errorEmail;
        if (key === 'cityRegion') nextErrors.cityRegion = t.inquiry.errorCity;
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    // Snapshot line items before submitDemoOrder clears the local cart
    const orderItems: DemoOrderItem[] = [];
    for (const entry of items) {
      const product = getProductById(entry.productId);
      if (!product) continue;
      orderItems.push({
        productId: product.id,
        sellerSlug: getSellerSlugForProduct(product) ?? 'lake-tana-weavers',
        certificateId: product.certificateId,
        title: product.title,
        unitPriceUsd: product.priceUsd,
        quantity: entry.quantity,
      });
    }

    const orderSubtotal = subtotalUsd;
    const result = submitDemoOrder(parsed.data.fullName);

    if (orderItems.length > 0) {
      createOrder({
        referenceId: result.referenceId,
        buyerUserId: currentUser?.id,
        customerName: parsed.data.fullName,
        customerEmail: parsed.data.email,
        cityRegion: parsed.data.cityRegion,
        note: parsed.data.note,
        items: orderItems,
        subtotalUsd: orderSubtotal,
      });
    }

    onConfirmed(result);
    toast.success(t.inquiry.toastSuccess, { description: result.referenceId });
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4 p-6">
      <Input
        id="inquiry-name"
        label={t.inquiry.fullNameLabel}
        placeholder={t.inquiry.fullNamePlaceholder}
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        error={errors.fullName}
        autoComplete="name"
      />
      <Input
        id="inquiry-email"
        type="email"
        label={t.inquiry.emailLabel}
        placeholder={t.inquiry.emailPlaceholder}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
        autoComplete="email"
      />
      <Input
        id="inquiry-city"
        label={t.inquiry.cityLabel}
        placeholder={t.inquiry.cityPlaceholder}
        value={cityRegion}
        onChange={(e) => setCityRegion(e.target.value)}
        error={errors.cityRegion}
        autoComplete="address-level2"
      />

      <div className="flex flex-col gap-1">
        <label
          htmlFor="inquiry-note"
          className="text-sm font-semibold leading-5 text-ink"
        >
          {t.inquiry.noteLabel}
        </label>
        <textarea
          id="inquiry-note"
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={t.inquiry.notePlaceholder}
          className="w-full rounded-[var(--radius-sm)] border border-border bg-surface px-4 py-2 text-sm leading-[22px] text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="flex items-center justify-between rounded-[var(--radius-sm)] border border-border bg-surface-muted px-3 py-2 text-xs">
        <span className="text-ink-muted">
          {totalCount}{' '}
          {totalCount === 1 ? t.catalog.itemCountSingle : t.catalog.itemsCount}
        </span>
        <span className="font-mono font-semibold text-ink tabular-nums">
          ${subtotalUsd} USD
        </span>
      </div>

      <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onCancel}>
          {t.inquiry.cancel}
        </Button>
        <Button type="submit">{t.inquiry.submit}</Button>
      </div>
    </form>
  );
}

export function DemoInquiryModal({ className }: DemoInquiryModalProps) {
  const { t } = useLanguage();
  const { currentUser } = useAuth();
  const { isInquiryOpen, closeInquiry } = useCart();
  const [confirmation, setConfirmation] = useState<DemoOrderConfirmation | null>(
    null,
  );

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      closeInquiry();
      setConfirmation(null);
    }
  };

  return (
    <Dialog open={isInquiryOpen} onOpenChange={handleOpenChange}>
      <DialogContent
        title={confirmation ? t.cart.confirmedTitle : t.inquiry.title}
        description={confirmation ? undefined : t.inquiry.subtitle}
        closeAriaLabel={t.cart.closeDrawerAria}
        className={className}
        headerExtra={
          <Badge variant="demo">
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.cart.demoPill}</span>
          </Badge>
        }
      >
        {confirmation ? (
          <div className="flex flex-col items-center gap-4 p-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-verified-soft text-on-verified-soft">
              <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
            </div>

            <div className="rounded-[var(--radius-sm)] border border-border bg-surface-muted px-4 py-2 font-mono text-sm font-medium text-ink tabular-nums">
              {t.cart.confirmedRefLabel}: {confirmation.referenceId}
            </div>

            <p className="max-w-sm text-sm leading-[22px] text-ink-muted">
              {t.cart.confirmedBody}
            </p>

            <dl className="grid w-full grid-cols-2 gap-3 rounded-[var(--radius-md)] border border-border bg-surface-muted p-3 text-xs">
              <div>
                <dt className="font-semibold text-ink-muted">
                  {t.cart.confirmedCountLabel}
                </dt>
                <dd className="mt-0.5 font-mono font-semibold text-ink tabular-nums">
                  {confirmation.itemCount}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink-muted">
                  {t.cart.confirmedTotalLabel}
                </dt>
                <dd className="mt-0.5 font-mono font-semibold text-ink tabular-nums">
                  ${confirmation.subtotalUsd} USD
                </dd>
              </div>
            </dl>

            <div className="flex w-full flex-col gap-2 pt-2 sm:flex-row">
              <Button asChild variant="secondary" className="flex-1">
                <Link to="/verify" onClick={() => handleOpenChange(false)}>
                  <QrCode className="h-4 w-4" aria-hidden="true" />
                  <span>{t.cart.verifyCta}</span>
                </Link>
              </Button>
              <Button asChild className="flex-1">
                <Link to="/catalog" onClick={() => handleOpenChange(false)}>
                  {t.cart.confirmedAgainCta}
                </Link>
              </Button>
            </div>
          </div>
        ) : (
          <InquiryFormBody
            key={`${isInquiryOpen ? 'open' : 'closed'}-${currentUser?.id ?? 'anon'}`}
            defaultName={currentUser?.fullName ?? ''}
            defaultEmail={currentUser?.email ?? ''}
            onCancel={() => handleOpenChange(false)}
            onConfirmed={setConfirmation}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
