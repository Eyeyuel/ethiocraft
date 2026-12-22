import certificatesData from '@/data/certificates.json';
import productsData from '@/data/products.json';
import { STATIC_PRODUCT_SELLER_MAP } from '@/data/sellers';
import type { Language } from '@/i18n/LanguageContext';
import {
  getCustomCertificates,
  getCustomProducts,
  getStoredSellers,
  type StoredProduct,
} from '@/lib/demoStore';
import type { SellerProfile } from '@/types/demo';
import type { Certificate, CertificateRegistry, Product } from '@/types/manifest';

const staticProducts = productsData as Product[];
const staticCertificates = certificatesData as CertificateRegistry;

/**
 * Returns all products: static seed catalog overlaid with seller-created
 * or edited products persisted in browser localStorage.
 */
export function getAllProducts(): readonly StoredProduct[] {
  const custom = getCustomProducts();
  if (custom.length === 0) return staticProducts;

  const byId = new Map<string, StoredProduct>();
  for (const item of staticProducts) {
    byId.set(item.id, {
      ...item,
      sellerSlug: STATIC_PRODUCT_SELLER_MAP[item.id],
    });
  }
  for (const item of custom) {
    byId.set(item.id, item);
  }
  return Array.from(byId.values());
}

export function getFeaturedProducts(): readonly StoredProduct[] {
  return getAllProducts().filter((item) => item.featured);
}

export function getProductById(productId: string): StoredProduct | undefined {
  return getAllProducts().find((item) => item.id === productId);
}

export function getProductBySlug(slug: string): StoredProduct | undefined {
  return getAllProducts().find((item) => item.slug === slug);
}

export function getCertificateById(certificateId: string): Certificate | undefined {
  const custom = getCustomCertificates();
  return custom[certificateId] ?? staticCertificates[certificateId];
}

export function getAllSellers(): readonly SellerProfile[] {
  return getStoredSellers();
}

export function getSellerBySlug(slug: string): SellerProfile | undefined {
  return getStoredSellers().find((seller) => seller.slug === slug);
}

export function getSellerSlugForProduct(product: StoredProduct): string | undefined {
  return product.sellerSlug ?? STATIC_PRODUCT_SELLER_MAP[product.id];
}

export function getProductsBySeller(sellerSlug: string): readonly StoredProduct[] {
  return getAllProducts().filter(
    (item) => getSellerSlugForProduct(item) === sellerSlug,
  );
}

export function getCategories(): readonly string[] {
  const unique = new Set(getAllProducts().map((item) => item.category));
  return Array.from(unique);
}

export function getRelatedProducts(product: Product, limit = 3): readonly StoredProduct[] {
  return getAllProducts()
    .filter((item) => item.id !== product.id)
    .slice(0, limit);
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
