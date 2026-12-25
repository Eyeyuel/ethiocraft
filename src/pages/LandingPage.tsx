import { useCallback, useMemo } from 'react';
import { toast } from 'sonner';
import { CooperativesSpotlightSection } from '@/components/CooperativesSpotlightSection';
import { CraftCategoriesSection } from '@/components/CraftCategoriesSection';
import { FaqSection } from '@/components/FaqSection';
import { FeaturedCraftsSection } from '@/components/FeaturedCraftsSection';
import { HeroSection } from '@/components/HeroSection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import { SellerCtaSection } from '@/components/SellerCtaSection';
import { TrustMetricsStrip } from '@/components/TrustMetricsStrip';
import { CRAFT_DISCIPLINES, HERO_MEDIA } from '@/data/landing';
import { useCart } from '@/hooks/useCart';
import { useSellerStore } from '@/hooks/useSellerStore';
import { useLanguage } from '@/i18n/LanguageContext';
import { getAllProducts, getCertificateById } from '@/lib/catalog';
import type { Product } from '@/types/manifest';

export interface LandingPageProps {
  readonly className?: string;
}

export function LandingPage({ className }: LandingPageProps) {
  const { addItem } = useCart();
  const { sellers, version } = useSellerStore();
  const { lang, t } = useLanguage();

  const allProducts = useMemo(() => {
    void version;
    return getAllProducts();
  }, [version]);

  const featuredProducts = useMemo(
    () => allProducts.filter((item) => item.featured),
    [allProducts],
  );

  const heroCertificate = useMemo(() => {
    void version;
    return getCertificateById(HERO_MEDIA.featuredCertificateId);
  }, [version]);

  const heroProduct = useMemo(
    () =>
      allProducts.find((item) => item.id === heroCertificate?.productId) ??
      allProducts[0],
    [allProducts, heroCertificate],
  );

  const uniqueRegionsCount = useMemo(() => {
    const regions = new Set(
      sellers.map((s) => s.region.split('(')[0].trim()),
    );
    return regions.size;
  }, [sellers]);

  const handleAddToBag = useCallback(
    (product: Product) => {
      addItem(product.id);
      const title =
        lang === 'am' && product.titleAm ? product.titleAm : product.title;
      toast.success(t.featured.addedToast, {
        description: `${title} • ${product.certificateId}`,
      });
    },
    [addItem, lang, t.featured.addedToast],
  );

  return (
    <div className={className}>
      {heroProduct && heroCertificate && (
        <HeroSection
          featuredProduct={heroProduct}
          featuredCertificate={heroCertificate}
        />
      )}
      <TrustMetricsStrip
        cooperativesCount={sellers.length}
        regionsCount={uniqueRegionsCount}
        disciplinesCount={CRAFT_DISCIPLINES.length}
      />
      <HowItWorksSection />
      <FeaturedCraftsSection
        products={featuredProducts}
        onAddToBag={handleAddToBag}
      />
      <CraftCategoriesSection />
      <CooperativesSpotlightSection sellers={sellers} />
      <SellerCtaSection />
      <FaqSection />
    </div>
  );
}
