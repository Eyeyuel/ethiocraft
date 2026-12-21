import { useCallback, useMemo } from 'react';
import { toast } from 'sonner';
import { FeaturedCraftsSection } from '@/components/FeaturedCraftsSection';
import { HeroSection } from '@/components/HeroSection';
import { HowItWorksSection } from '@/components/HowItWorksSection';
import certificatesData from '@/data/certificates.json';
import { HERO_MEDIA } from '@/data/landing';
import productsData from '@/data/products.json';
import { useCart } from '@/hooks/useCart';
import { useLanguage } from '@/i18n/LanguageContext';
import type { CertificateRegistry, Product } from '@/types/manifest';

export interface LandingPageProps {
  readonly className?: string;
}

const allProducts = productsData as Product[];
const certificates = certificatesData as CertificateRegistry;

export function LandingPage({ className }: LandingPageProps) {
  const { addItem } = useCart();
  const { lang, t } = useLanguage();

  const featuredProducts = useMemo(
    () => allProducts.filter((item) => item.featured),
    [],
  );

  const heroCertificate = certificates[HERO_MEDIA.featuredCertificateId];
  const heroProduct = useMemo(
    () =>
      allProducts.find((item) => item.id === heroCertificate?.productId) ??
      allProducts[0],
    [heroCertificate],
  );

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
      <HowItWorksSection />
      <FeaturedCraftsSection
        products={featuredProducts}
        onAddToBag={handleAddToBag}
      />
    </div>
  );
}
