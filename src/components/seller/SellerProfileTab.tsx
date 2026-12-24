import { BadgeCheck, Copy, ExternalLink, Upload } from 'lucide-react';
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ETHIOPIAN_REGIONS, PRESET_CRAFT_IMAGES } from '@/data/sellers';
import { useLanguage } from '@/i18n/LanguageContext';
import { readAndResizeImageFile } from '@/lib/demoStore';
import { sellerProfileSchema } from '@/lib/productSchema';
import { cn } from '@/lib/utils';
import type { SellerProfile } from '@/types/demo';

export interface SellerProfileTabProps {
  readonly seller: SellerProfile;
  readonly productsCount: number;
  readonly onSave: (
    patch: Partial<Omit<SellerProfile, 'slug' | 'ownerUserId' | 'joinedAt'>>,
  ) => void;
}

export function SellerProfileTab({
  seller,
  productsCount,
  onSave,
}: SellerProfileTabProps) {
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [shopName, setShopName] = useState(seller.shopName);
  const [shopNameAm, setShopNameAm] = useState(seller.shopNameAm ?? '');
  const [region, setRegion] = useState(seller.region);
  const [story, setStory] = useState(seller.story);
  const [storyAm, setStoryAm] = useState(seller.storyAm ?? '');
  const [bannerImage, setBannerImage] = useState(seller.bannerImage);
  const [shopNameError, setShopNameError] = useState<string | undefined>();
  const [uploadError, setUploadError] = useState<string | null>(null);

  const storefrontPath = `/sellers/${seller.slug}`;

  const handleBannerUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    try {
      const dataUrl = await readAndResizeImageFile(file, 1200, 0.78);
      setBannerImage(dataUrl);
    } catch {
      setUploadError(t.seller.uploadPhotoError);
    } finally {
      event.target.value = '';
    }
  };

  const handleCopyLink = async () => {
    const fullUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${storefrontPath}`
        : storefrontPath;
    try {
      await navigator.clipboard.writeText(fullUrl);
      toast.success(t.seller.copiedLinkToast);
    } catch {
      toast.success(fullUrl);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = sellerProfileSchema.safeParse({
      shopName,
      shopNameAm: shopNameAm || undefined,
      region,
      story,
      storyAm: storyAm || undefined,
      bannerImage,
    });

    if (!parsed.success) {
      setShopNameError(t.seller.errShopNameRequired);
      return;
    }

    setShopNameError(undefined);
    onSave({
      shopName: parsed.data.shopName,
      shopNameAm: parsed.data.shopNameAm,
      region: parsed.data.region,
      story: parsed.data.story,
      storyAm: parsed.data.storyAm,
      bannerImage: parsed.data.bannerImage,
    });
    toast.success(t.seller.profileSavedToast);
  };

  return (
    <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 xl:gap-10">
      {/* Left Description Column */}
      <div className="flex flex-col gap-1.5 lg:sticky lg:top-20 lg:col-span-3">
        <h2 className="font-display text-xl font-semibold leading-[26px] text-ink">
          {t.seller.profileTitle}
        </h2>
        <p className="text-sm leading-[22px] text-ink-muted">
          {t.seller.profileSubtitle}
        </p>
      </div>

      {/* Middle Open Form Column */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-4 lg:col-span-5"
      >
        <Input
          id="profile-shop-name-en"
          label={t.seller.shopNameEnLabel}
          value={shopName}
          onChange={(e) => {
            setShopName(e.target.value);
            if (shopNameError) setShopNameError(undefined);
          }}
          error={shopNameError}
          className="h-10 bg-surface"
        />

        <Input
          id="profile-shop-name-am"
          label={t.seller.shopNameAmLabel}
          value={shopNameAm}
          onChange={(e) => setShopNameAm(e.target.value)}
          className="h-10 bg-surface"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="profile-region"
              className="text-sm font-semibold leading-5 text-ink"
            >
              {t.seller.originRegionLabel}
            </label>
            <select
              id="profile-region"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="h-10 w-full rounded-[var(--radius-sm)] border border-border bg-surface px-3 text-sm text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {!ETHIOPIAN_REGIONS.includes(region) && (
                <option value={region}>{region}</option>
              )}
              {ETHIOPIAN_REGIONS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="profile-storefront-url"
              className="text-sm font-semibold leading-5 text-ink"
            >
              {t.seller.publicLinkLabel}
            </label>
            <input
              id="profile-storefront-url"
              type="text"
              readOnly
              value={storefrontPath}
              className="h-10 w-full rounded-[var(--radius-sm)] border border-border bg-surface-muted px-3 font-mono text-xs font-medium text-ink"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleCopyLink}>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.seller.copyLinkButton}</span>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link to={storefrontPath}>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.seller.openStorefrontButton}</span>
            </Link>
          </Button>
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="profile-story-en"
            className="text-sm font-semibold leading-5 text-ink"
          >
            {t.seller.storyEnLabel}
          </label>
          <textarea
            id="profile-story-en"
            rows={3}
            value={story}
            onChange={(e) => setStory(e.target.value)}
            className="w-full resize-y rounded-[var(--radius-sm)] border border-border bg-surface p-3 text-sm leading-[22px] text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="profile-story-am"
            className="text-sm font-semibold leading-5 text-ink"
          >
            {t.seller.storyAmLabel}
          </label>
          <textarea
            id="profile-story-am"
            rows={2}
            value={storyAm}
            onChange={(e) => setStoryAm(e.target.value)}
            className="w-full resize-y rounded-[var(--radius-sm)] border border-border bg-surface p-3 text-sm leading-[22px] text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Banner Picker */}
        <div className="flex flex-col gap-2.5 border-t border-border pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold text-ink">
              {t.seller.bannerLabel}
            </span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleBannerUpload}
              className="sr-only"
            />
            <Button
              variant="outline"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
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
                onClick={() => setBannerImage(preset.path)}
                aria-label={preset.label}
                className={cn(
                  'h-10 w-16 cursor-pointer overflow-hidden rounded-[var(--radius-sm)] transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  bannerImage === preset.path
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

        <div className="flex justify-end pt-2">
          <Button type="submit" className="rounded-[var(--radius-sm)]">
            {t.seller.saveProfileButton}
          </Button>
        </div>
      </form>

      {/* Right Live Mini Storefront Preview */}
      <div className="flex flex-col gap-2.5 lg:sticky lg:top-20 lg:col-span-4">
        <span className="text-xs font-semibold text-ink-muted">
          {t.seller.livePreviewLabel}
        </span>
        <div className="overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface">
          <img
            src={bannerImage}
            alt={shopName}
            className="h-32 w-full object-cover"
          />
          <div className="flex flex-col gap-2 p-4">
            <div className="inline-flex">
              <Badge variant="verifiedCompact">
                <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.seller.verifiedBadge}</span>
              </Badge>
            </div>
            <h3 className="font-display text-xl font-semibold leading-[26px] text-ink">
              {shopName || seller.shopName}
            </h3>
            <p className="text-sm text-ink-muted">
              {region} •{' '}
              <span className="font-mono tabular-nums">
                {productsCount}{' '}
                {productsCount === 1
                  ? t.storefront.craftSingular
                  : t.storefront.craftPlural}
              </span>
            </p>
            <p className="line-clamp-3 text-xs leading-[18px] text-ink-muted">
              {story || seller.story}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
