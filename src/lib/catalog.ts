import certificatesData from '@/data/certificates.json';
import productsData from '@/data/products.json';
import type { Language } from '@/i18n/LanguageContext';
import type { Certificate, CertificateRegistry, Product } from '@/types/manifest';

const products = productsData as Product[];
const certificates = certificatesData as CertificateRegistry;

export function getAllProducts(): readonly Product[] {
  return products;
}

export function getFeaturedProducts(): readonly Product[] {
  return products.filter((item) => item.featured);
}

export function getProductById(productId: string): Product | undefined {
  return products.find((item) => item.id === productId);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((item) => item.slug === slug);
}

export function getCertificateById(certificateId: string): Certificate | undefined {
  return certificates[certificateId];
}

export function getCategories(): readonly string[] {
  const unique = new Set(products.map((item) => item.category));
  return Array.from(unique);
}

export function getRelatedProducts(product: Product, limit = 3): readonly Product[] {
  return products.filter((item) => item.id !== product.id).slice(0, limit);
}

export interface LocalizedProductCopy {
  readonly title: string;
  readonly category: string;
  readonly originRegion: string;
  readonly artisanGroup: string;
  readonly materials: string[];
  readonly description: string;
  readonly artisanStory: string;
  readonly specs: Record<string, string>;
}

export function localizeProduct(product: Product, lang: Language): LocalizedProductCopy {
  const useAm = lang === 'am';
  return {
    title: useAm && product.titleAm ? product.titleAm : product.title,
    category: useAm && product.categoryAm ? product.categoryAm : product.category,
    originRegion:
      useAm && product.originRegionAm ? product.originRegionAm : product.originRegion,
    artisanGroup:
      useAm && product.artisanGroupAm ? product.artisanGroupAm : product.artisanGroup,
    materials: useAm && product.materialsAm ? product.materialsAm : product.materials,
    description:
      useAm && product.descriptionAm
        ? product.descriptionAm
        : (product.description ?? ''),
    artisanStory:
      useAm && product.artisanStoryAm
        ? product.artisanStoryAm
        : (product.artisanStory ?? ''),
    specs: useAm && product.specsAm ? product.specsAm : (product.specs ?? {}),
  };
}
