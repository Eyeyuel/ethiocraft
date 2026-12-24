import {
  BadgeCheck,
  ToggleLeft,
  ToggleRight,
  Upload,
} from 'lucide-react';
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { toast } from 'sonner';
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
  const [materialsRaw, setMaterialsRaw] = useState(
    editingProduct?.materials.join(', ') ?? '',
  );
  const [inStock, setInStock] = useState(editingProduct?.inStock ?? true);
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
  const [errors, setErrors] = useState<{ title?: string; priceUsd?: string }>(
    {},
  );
  const [saving, setSaving] = useState(false);

  const materialChips = materialsRaw
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);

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
      materialsRaw,
      inStock,
      description: description || undefined,
      artisanStory: artisanStory || undefined,
      dimensions: dimensions || undefined,
      weight: weight || undefined,
      technique: technique || undefined,
      care: care || undefined,
      image,
    });

    if (!parsed.success) {
      const next: { title?: string; priceUsd?: string } = {};
      for (const issue of parsed.error.issues) {
        if (issue.path[0] === 'title') next.title = t.seller.errTitleRequired;
        if (issue.path[0] === 'priceUsd') next.priceUsd = t.seller.errPriceInvalid;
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
        inStock: parsed.data.inStock,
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
      <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-6 py-5">
        {/* Section 1: Identity & Pricing */}
        <div className="flex flex-col gap-4 border-b border-border pb-5">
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

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="flex flex-col gap-1">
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

            <div className="flex flex-col gap-1">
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

            <Input
              id="product-price"
              type="number"
              min={1}
              step="1"
              mono
              label={`${t.seller.priceLabel} *`}
              value={priceUsd}
              onChange={(e) => {
                setPriceUsd(e.target.value);
                if (errors.priceUsd) {
                  setErrors((prev) => ({ ...prev, priceUsd: undefined }));
                }
              }}
              error={errors.priceUsd}
              className="h-10 bg-bg tabular-nums"
            />
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <Input
              id="product-materials"
              label={t.seller.materialsLabel}
              placeholder={t.seller.materialsPlaceholder}
              value={materialsRaw}
              onChange={(e) => setMaterialsRaw(e.target.value)}
              className="h-10 bg-bg"
              containerClassName="flex-1"
            />
            <button
              type="button"
              aria-pressed={inStock}
              onClick={() => setInStock((prev) => !prev)}
              className={cn(
                'inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                inStock
                  ? 'bg-verified-soft text-on-verified-soft'
                  : 'bg-surface-muted text-ink-muted',
              )}
            >
              {inStock ? (
                <ToggleRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <ToggleLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{inStock ? t.seller.inStock : t.seller.outOfStock}</span>
            </button>
          </div>
        </div>

        {/* Section 2: Story & Specs */}
        <div className="flex flex-col gap-4 border-b border-border pb-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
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
            <div className="flex flex-col gap-1">
              <label
                htmlFor="product-story"
                className="text-sm font-semibold leading-5 text-ink"
              >
                {t.seller.storyLabel}
              </label>
              <textarea
                id="product-story"
                rows={2}
                value={artisanStory}
                onChange={(e) => setArtisanStory(e.target.value)}
                placeholder={t.seller.storyPlaceholder}
                className="w-full resize-y rounded-[var(--radius-sm)] border border-border bg-bg p-3 text-sm text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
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
        </div>

        {/* Section 3: Registered Photo */}
        <div className="flex flex-col gap-3">
          <span className="text-sm font-semibold text-ink">
            {t.seller.photoLabel}
          </span>
          <div className="flex flex-col items-start gap-3 rounded-[var(--radius-md)] border border-dashed border-border bg-bg p-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <img
                src={image}
                alt={title || t.seller.photoLabel}
                className="h-12 w-12 shrink-0 rounded-[var(--radius-sm)] object-cover"
              />
              <span className="text-xs leading-[18px] text-ink-muted">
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
              variant="outline"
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
        </div>

        <div className="flex items-center gap-2 rounded-[var(--radius-sm)] bg-verified-soft px-3.5 py-2.5 text-on-verified-soft">
          <BadgeCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <p className="text-xs font-semibold leading-5">
            {t.seller.autoIssueBanner}
          </p>
        </div>
      </div>

      {/* Sticky Drawer Footer */}
      <div className="flex items-center justify-end gap-2 border-t border-border bg-bg px-6 py-4">
        <Button variant="secondary" onClick={onCancel} disabled={saving}>
          {t.seller.cancelButton}
        </Button>
        <Button type="submit" disabled={saving} className="rounded-[var(--radius-sm)]">
          {saving ? t.seller.savingButton : t.seller.saveProductButton}
        </Button>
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
        className="max-w-[520px]"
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
