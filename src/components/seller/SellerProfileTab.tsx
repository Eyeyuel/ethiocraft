import { Copy, ExternalLink, Upload } from 'lucide-react';
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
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
  readonly onSave: (
    patch: Partial<Omit<SellerProfile, 'slug' | 'ownerUserId' | 'joinedAt'>>,
  ) => void;
}

export function SellerProfileTab({ seller, onSave }: SellerProfileTabProps) {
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
    <section className="flex flex-col gap-5 rounded-[var(--radius-lg)] border border-border bg-surface p-4 sm:p-6">
      <div>
        <h2 className="font-display text-2xl font-semibold leading-[30px] text-ink">
          {t.seller.profileTitle}
        </h2>
        <p className="mt-1 text-sm leading-[22px] text-ink-muted">
          {t.seller.profileSubtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input
            id="profile-shop-name-en"
            label={t.seller.shopNameEnLabel}
            value={shopName}
            onChange={(e) => {
              setShopName(e.target.value);
              if (shopNameError) setShopNameError(undefined);
            }}
            error={shopNameError}
            className="bg-bg"
          />
          <Input
            id="profile-shop-name-am"
            label={t.seller.shopNameAmLabel}
            value={shopNameAm}
            onChange={(e) => setShopNameAm(e.target.value)}
            className="bg-bg"
          />
        </div>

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
              className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-4 py-2 text-sm leading-[22px] text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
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
            <div className="flex flex-wrap items-center gap-2">
              <input
                id="profile-storefront-url"
                type="text"
                readOnly
                value={storefrontPath}
                className="min-w-0 flex-1 rounded-[var(--radius-sm)] border border-border bg-surface-muted px-3 py-2 font-mono text-xs font-medium text-ink"
              />
              <Button variant="secondary" size="sm" onClick={handleCopyLink}>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.seller.copyLinkButton}</span>
              </Button>
              <Button asChild variant="secondary" size="sm">
                <Link to={storefrontPath}>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.seller.openStorefrontButton}</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
              className="w-full resize-y rounded-[var(--radius-sm)] border border-border bg-bg px-4 py-2 text-sm leading-[22px] text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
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
              rows={3}
              value={storyAm}
              onChange={(e) => setStoryAm(e.target.value)}
              className="w-full resize-y rounded-[var(--radius-sm)] border border-border bg-bg px-4 py-2 text-sm leading-[22px] text-ink focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Banner Picker */}
        <div className="flex flex-col gap-2.5 border-t border-border pt-4">
          <span className="text-sm font-semibold leading-5 text-ink">
            {t.seller.bannerLabel}
          </span>
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <img
                src={bannerImage}
                alt={shopName}
                className="h-14 w-24 shrink-0 rounded-[var(--radius-sm)] border border-border object-cover"
              />
              <span className="text-xs text-ink-muted">{t.seller.bannerHint}</span>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleBannerUpload}
              className="sr-only"
            />
            <Button
              variant="secondary"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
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
                onClick={() => setBannerImage(preset.path)}
                aria-label={preset.label}
                className={cn(
                  'h-10 w-16 cursor-pointer overflow-hidden rounded-[var(--radius-sm)] transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  bannerImage === preset.path
                    ? 'border-2 border-primary opacity-100'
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
          <Button type="submit">{t.seller.saveProfileButton}</Button>
        </div>
      </form>
    </section>
  );
}
