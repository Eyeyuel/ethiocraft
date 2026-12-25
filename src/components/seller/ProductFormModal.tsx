import {
  AlertTriangle,
  BadgeCheck,
  CheckCircle2,
  Minus,
  PauseCircle,
  Plus,
  Upload,
} from 'lucide-react';
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { toast } from 'sonner';
import { LoomDiamondPulse } from '@/components/TibebLoader';
import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent } from '@/components/ui/Dialog';
import { Input } from '@/components/ui/Input';
import {
  CRAFT_CATEGORIES,
  ETHIOPIAN_REGIONS,
  PRESET_CRAFT_IMAGES,
} from '@/data/sellers';
import type { SaveProductInput } from '@/hooks/useSellerStore';
import { useLanguage } from '@/i18n/LanguageContext';
import { readAndResizeImageFile, type StoredProduct } from '@/lib/demoStore';
import { productFormSchema } from '@/lib/productSchema';
import { cn } from '@/lib/utils';
import type { SellerProfile } from '@/types/demo';

export interface ProductFormModalProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly seller: SellerProfile;
  readonly editingProduct: StoredProduct | null;
  readonly onSave: (input: SaveProductInput) => Promise<void>;
}

interface InnerFormProps {
  readonly seller: SellerProfile;
  readonly editingProduct: StoredProduct | null;
  readonly onCancel: () => void;
  readonly onSave: (input: SaveProductInput) => Promise<void>;
}

function ProductFormBody({
  seller,
  editingProduct,
  onCancel,
  onSave,
}: InnerFormProps) {
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const initialQty = editingProduct
    ? (editingProduct.stockQuantity ?? (editingProduct.inStock ? 5 : 0))
    : 12;

  const [title, setTitle] = useState(editingProduct?.title ?? '');
  const [titleAm, setTitleAm] = useState(editingProduct?.titleAm ?? '');
  const [category, setCategory] = useState(
    editingProduct?.category ?? CRAFT_CATEGORIES[0] ?? 'Textiles',
  );
  const [originRegion, setOriginRegion] = useState(
    editingProduct?.originRegion ?? seller.region,
  );
  const [priceUsd, setPriceUsd] = useState(
    editingProduct ? String(editingProduct.priceUsd) : '85',
  );
  const [stockQuantity, setStockQuantity] = useState(String(initialQty));
  const [materialsRaw, setMaterialsRaw] = useState(
    editingProduct?.materials.join(', ') ?? '',
  );
  const [description, setDescription] = useState(
    editingProduct?.description ?? '',
  );
  const [artisanStory, setArtisanStory] = useState(
    editingProduct?.artisanStory ?? '',
  );
  const [dimensions, setDimensions] = useState(
    editingProduct?.specs?.Dimensions ?? '',
  );
  const [weight, setWeight] = useState(editingProduct?.specs?.Weight ?? '');
  const [technique, setTechnique] = useState(
    editingProduct?.specs?.Technique ?? '',
  );
  const [care, setCare] = useState(editingProduct?.specs?.Care ?? '');
  const [image, setImage] = useState(
    editingProduct?.images[0] ?? PRESET_CRAFT_IMAGES[0].path,
  );
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [errors, setErrors] = useState<{
    title?: string;
    priceUsd?: string;
    stockQuantity?: string;
  }>({});
  const [saving, setSaving] = useState(false);

  const numericQty = Number.isFinite(Number(stockQuantity))
    ? Math.max(0, Math.min(9999, Math.floor(Number(stockQuantity) || 0)))
    : 0;
  const numericPrice = Number.isFinite(Number(priceUsd)) ? Number(priceUsd) : 0;
  const isOut = numericQty === 0;
  const isLow = numericQty >= 1 && numericQty <= 3;

  const materialChips = materialsRaw
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);

  const adjustQuantity = (delta: number) => {
    const next = Math.max(0, Math.min(9999, numericQty + delta));
    setStockQuantity(String(next));
    if (errors.stockQuantity) {
      setErrors((prev) => ({ ...prev, stockQuantity: undefined }));
    }
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    try {
      const dataUrl = await readAndResizeImageFile(file);
      setImage(dataUrl);
    } catch {
      setUploadError(t.seller.uploadPhotoError);
    } finally {
      event.target.value = '';
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = productFormSchema.safeParse({
      title,
      titleAm: titleAm || undefined,
      category,
      originRegion,
      priceUsd,
      stockQuantity,
      materialsRaw,
      description: description || undefined,
      artisanStory: artisanStory || undefined,
      dimensions: dimensions || undefined,
      weight: weight || undefined,
      technique: technique || undefined,
      care: care || undefined,
      image,
    });

    if (!parsed.success) {
      const next: {
        title?: string;
        priceUsd?: string;
        stockQuantity?: string;
      } = {};
      for (const issue of parsed.error.issues) {
        if (issue.path[0] === 'title') next.title = t.seller.errTitleRequired;
        if (issue.path[0] === 'priceUsd') next.priceUsd = t.seller.errPriceInvalid;
        if (issue.path[0] === 'stockQuantity') {
          next.stockQuantity = t.seller.errQuantityInvalid;
        }
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setSaving(true);
    try {
      const specs: Record<string, string> = {};
      if (parsed.data.dimensions) specs.Dimensions = parsed.data.dimensions;
      if (parsed.data.weight) specs.Weight = parsed.data.weight;
      if (parsed.data.technique) specs.Technique = parsed.data.technique;
      if (parsed.data.care) specs.Care = parsed.data.care;

      await onSave({
        existingId: editingProduct?.id,
        sellerSlug: seller.slug,
        artisanGroup: seller.shopName,
        title: parsed.data.title,
        titleAm: parsed.data.titleAm,
        category: parsed.data.category,
        priceUsd: parsed.data.priceUsd,
        originRegion: parsed.data.originRegion,
        materials: materialChips.length > 0 ? materialChips : ['Handmade'],
        image: parsed.data.image,
        inStock: parsed.data.stockQuantity > 0,
        stockQuantity: parsed.data.stockQuantity,
        description: parsed.data.description,
        artisanStory: parsed.data.artisanStory,
        specs: Object.keys(specs).length > 0 ? specs : undefined,
      });
      toast.success(t.seller.productSavedToast);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex min-h-0 flex-1 flex-col"
    >
      <div className="flex flex-1 flex-col gap-6 overflow-y-auto px-6 py-5">
        {/* Section 1: Product Identity */}
        <section className="flex flex-col gap-4 border-b border-border pb-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {t.seller.sectionIdentity}
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              id="product-title-en"
              label={`${t.seller.titleEnLabel} *`}
              placeholder={t.seller.titleEnPlaceholder}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (errors.title) setErrors((prev) => ({ ...prev, title: undefined }));
              }}
              error={errors.title}
              className="h-10 bg-bg"
            />
            <Input
              id="product-title-am"
              label={t.seller.titleAmLabel}
              placeholder={t.seller.titleAmPlaceholder}
              value={titleAm}
              onChange={(e) => setTitleAm(e.target.value)}
              className="h-10 bg-bg"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="product-category"
                className="text-sm font-semibold leading-5 text-ink"
              >
                {t.seller.categoryLabel}
              </label>
              <select
                id="product-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-10 w-full rounded-[var(--radius-sm)] border border-border bg-bg px-3 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {CRAFT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="product-region"
                className="text-sm font-semibold leading-5 text-ink"
              >
                {t.seller.originRegionLabel}
              </label>
              <select
                id="product-region"
                value={originRegion}
                onChange={(e) => setOriginRegion(e.target.value)}
                className="h-10 w-full rounded-[var(--radius-sm)] border border-border bg-bg px-3 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {!ETHIOPIAN_REGIONS.includes(originRegion) && (
                  <option value={originRegion}>{originRegion}</option>
                )}
                {ETHIOPIAN_REGIONS.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        {/* Section 2: Pricing & Inventory Highlight Panel */}
        <section className="flex flex-col gap-4 border-b border-border pb-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {t.seller.sectionPricingInventory}
          </h3>

          <div className="flex flex-col gap-4 rounded-[var(--radius-md)] border border-border bg-bg p-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="product-price"
                  className="text-sm font-semibold leading-5 text-ink"
                >
                  {t.seller.priceLabel} *
                </label>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 font-mono text-sm font-medium text-ink-muted"
                  >
                    $
                  </span>
                  <input
                    id="product-price"
                    type="number"
                    min={1}
                    step="1"
                    value={priceUsd}
                    onChange={(e) => {
                      setPriceUsd(e.target.value);
                      if (errors.priceUsd) {
                        setErrors((prev) => ({ ...prev, priceUsd: undefined }));
                      }
                    }}
                    className={cn(
                      'h-10 w-full rounded-[var(--radius-sm)] border bg-surface pl-7 pr-3 font-mono text-sm font-medium text-ink tabular-nums focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary',
                      errors.priceUsd ? 'border-danger' : 'border-border',
                    )}
                  />
                </div>
                {errors.priceUsd && (
                  <p role="alert" className="text-xs font-medium text-danger">
                    {errors.priceUsd}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="product-quantity"
                  className="text-sm font-semibold leading-5 text-ink"
                >
                  {t.seller.quantityLabel} *
                </label>
                <div className="flex items-center overflow-hidden rounded-[var(--radius-sm)] border border-border bg-surface focus-within:border-primary focus-within:ring-2 focus-within:ring-primary">
                  <button
                    type="button"
                    onClick={() => adjustQuantity(-1)}
                    disabled={numericQty <= 0}
                    aria-label={t.product.decreaseQtyAria}
                    className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border-r border-border text-ink transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <input
                    id="product-quantity"
                    type="number"
                    min={0}
                    max={9999}
                    step="1"
                    value={stockQuantity}
                    onChange={(e) => {
                      setStockQuantity(e.target.value);
                      if (errors.stockQuantity) {
                        setErrors((prev) => ({
                          ...prev,
                          stockQuantity: undefined,
                        }));
                      }
                    }}
                    className="h-10 w-full min-w-0 bg-transparent px-2 text-center font-mono text-sm font-semibold text-ink tabular-nums focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => adjustQuantity(1)}
                    disabled={numericQty >= 9999}
                    aria-label={t.product.increaseQtyAria}
                    className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border-l border-border text-ink transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                {errors.stockQuantity && (
                  <p role="alert" className="text-xs font-medium text-danger">
                    {errors.stockQuantity}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
              <span
                role="status"
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold',
                  isOut
                    ? 'bg-danger-soft text-on-danger-soft'
                    : isLow
                      ? 'bg-accent-soft text-on-accent-soft'
                      : 'bg-verified-soft text-on-verified-soft',
                )}
              >
                {isOut ? (
                  <PauseCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : isLow ? (
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {isOut
                    ? t.seller.outOfStock
                    : isLow
                      ? t.seller.lowStock
                      : t.seller.inStock}
                </span>
              </span>
              <p className="text-xs leading-[18px] text-ink-muted">
                {t.seller.quantityHint}
              </p>
            </div>
          </div>

          <Input
            id="product-materials"
            label={t.seller.materialsLabel}
            placeholder={t.seller.materialsPlaceholder}
            hint={t.seller.materialsHint}
            value={materialsRaw}
            onChange={(e) => setMaterialsRaw(e.target.value)}
            className="h-10 bg-bg"
          />
        </section>

        {/* Section 3: Craft Photo */}
        <section className="flex flex-col gap-3 border-b border-border pb-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {t.seller.sectionPhoto}
          </h3>
          <div className="flex flex-col items-start gap-4 rounded-[var(--radius-md)] border border-dashed border-border bg-bg p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <img
                src={image}
                alt={title || t.seller.photoLabel}
                className="h-20 w-20 shrink-0 rounded-[var(--radius-sm)] border border-border object-cover"
              />
              <span className="max-w-[210px] text-xs leading-[18px] text-ink-muted">
                {t.seller.uploadPhotoPrompt}
              </span>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileChange}
              className="sr-only"
            />
            <Button
              variant="secondary"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
              className="shrink-0"
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>{t.seller.uploadPhotoButton}</span>
            </Button>
          </div>
          {uploadError && (
            <p role="alert" className="text-xs font-medium text-danger">
              {uploadError}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-2">
            {PRESET_CRAFT_IMAGES.map((preset) => (
              <button
                key={preset.path}
                type="button"
                onClick={() => setImage(preset.path)}
                aria-label={preset.label}
                className={cn(
                  'h-12 w-12 cursor-pointer overflow-hidden rounded-[var(--radius-sm)] transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  image === preset.path
                    ? 'opacity-100 ring-2 ring-primary'
                    : 'border border-border opacity-75 hover:opacity-100',
                )}
              >
                <img
                  src={preset.path}
                  alt={preset.label}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </section>

        {/* Section 4: Story & Specifications */}
        <section className="flex flex-col gap-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {t.seller.sectionStorySpecs}
          </h3>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="product-description"
                className="text-sm font-semibold leading-5 text-ink"
              >
                {t.seller.descriptionLabel}
              </label>
              <textarea
                id="product-description"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t.seller.descriptionPlaceholder}
                className="w-full resize-y rounded-[var(--radius-sm)] border border-border bg-bg p-3 text-sm text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="product-story"
                className="text-sm font-semibold leading-5 text-ink"
              >
                {t.seller.storyLabel}
              </label>
              <textarea
                id="product-story"
                rows={3}
                value={artisanStory}
                onChange={(e) => setArtisanStory(e.target.value)}
                placeholder={t.seller.storyPlaceholder}
                className="w-full resize-y rounded-[var(--radius-sm)] border border-border bg-bg p-3 text-sm text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
            <Input
              id="spec-dimensions"
              label={t.seller.specDimensions}
              placeholder="210 × 95 cm"
              mono
              value={dimensions}
              onChange={(e) => setDimensions(e.target.value)}
              className="h-9 bg-bg px-3 text-xs"
            />
            <Input
              id="spec-weight"
              label={t.seller.specWeight}
              placeholder="420 g"
              mono
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="h-9 bg-bg px-3 text-xs"
            />
            <Input
              id="spec-technique"
              label={t.seller.specTechnique}
              placeholder="Pit-loom"
              value={technique}
              onChange={(e) => setTechnique(e.target.value)}
              className="h-9 bg-bg px-3 text-xs"
            />
            <Input
              id="spec-care"
              label={t.seller.specCare}
              placeholder="Hand wash"
              value={care}
              onChange={(e) => setCare(e.target.value)}
              className="h-9 bg-bg px-3 text-xs"
            />
          </div>
        </section>

        {/* Verification confirmation strip */}
        <div className="flex items-center gap-2 rounded-[var(--radius-sm)] bg-verified-soft px-3.5 py-2.5 text-on-verified-soft">
          <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <p className="text-xs font-semibold leading-5">
            {t.seller.autoIssueBanner}
          </p>
        </div>
      </div>

      {/* Sticky Drawer Footer with Live Summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-bg px-6 py-4">
        <span className="font-mono text-xs font-medium text-ink-muted tabular-nums">
          {isOut
            ? t.seller.outOfStock
            : `${numericQty} ${t.seller.unitsSummary}`}{' '}
          • ${numericPrice > 0 ? numericPrice : 0}
        </span>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={onCancel} disabled={saving}>
            {t.seller.cancelButton}
          </Button>
          <Button
            type="submit"
            disabled={saving}
            className="rounded-[var(--radius-sm)]"
          >
            {saving && <LoomDiamondPulse size="sm" />}
            <span>
              {saving ? t.seller.savingButton : t.seller.saveProductButton}
            </span>
          </Button>
        </div>
      </div>
    </form>
  );
}

export function ProductFormModal({
  open,
  onOpenChange,
  seller,
  editingProduct,
  onSave,
}: ProductFormModalProps) {
  const { t } = useLanguage();
  const formKey = editingProduct?.id ?? (open ? 'new-open' : 'new-closed');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        variant="drawer"
        title={editingProduct ? t.seller.formEditTitle : t.seller.formAddTitle}
        description={t.seller.formDescription}
        closeAriaLabel={t.seller.cancelButton}
        className="max-w-[580px]"
      >
        <ProductFormBody
          key={formKey}
          seller={seller}
          editingProduct={editingProduct}
          onCancel={() => onOpenChange(false)}
          onSave={onSave}
        />
      </DialogContent>
    </Dialog>
  );
}
