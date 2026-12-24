import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { getAllProducts } from '@/lib/catalog';
import {
  ensureUniqueSlug,
  generateNextProductIds,
  getCustomCertificates,
  getCustomProducts,
  getStoredSellers,
  slugifyText,
  writeJson,
  type StoredProduct,
} from '@/lib/demoStore';
import { buildCanonicalPayload, sha256Hex } from '@/lib/verify';
import { DEMO_STORAGE_KEYS, type SellerProfile } from '@/types/demo';
import type { Certificate, CertificateRegistry } from '@/types/manifest';

export interface SaveProductInput {
  readonly existingId?: string;
  readonly sellerSlug: string;
  readonly artisanGroup: string;
  readonly title: string;
  readonly titleAm?: string;
  readonly category: string;
  readonly priceUsd: number;
  readonly originRegion: string;
  readonly materials: string[];
  readonly image: string;
  readonly inStock: boolean;
  readonly stockQuantity?: number;
  readonly description?: string;
  readonly artisanStory?: string;
  readonly specs?: Record<string, string>;
}

interface SellerStoreContextValue {
  version: number;
  sellers: readonly SellerProfile[];
  saveProduct: (input: SaveProductInput) => Promise<{
    product: StoredProduct;
    certificate: Certificate;
  }>;
  toggleStock: (productId: string) => void;
  deleteCustomProduct: (productId: string) => void;
  updateSellerProfile: (
    slug: string,
    patch: Partial<Omit<SellerProfile, 'slug' | 'ownerUserId' | 'joinedAt'>>,
  ) => SellerProfile | null;
  refreshFromStorage: () => void;
}

const SellerStoreContext = createContext<SellerStoreContextValue | null>(null);

export interface SellerStoreProviderProps {
  readonly children: ReactNode;
}

export function SellerStoreProvider({ children }: SellerStoreProviderProps) {
  const [sellers, setSellers] = useState<SellerProfile[]>(getStoredSellers);
  const [version, setVersion] = useState(0);

  const bump = useCallback(() => setVersion((v) => v + 1), []);

  const refreshFromStorage = useCallback(() => {
    setSellers(getStoredSellers());
    bump();
  }, [bump]);

  const saveProduct = useCallback(
    async (input: SaveProductInput) => {
      const all = getAllProducts();
      const customProducts = getCustomProducts();
      const customCerts: CertificateRegistry = { ...getCustomCertificates() };

      const existing = input.existingId
        ? all.find((p) => p.id === input.existingId)
        : undefined;

      const ids = existing
        ? { productId: existing.id, certificateId: existing.certificateId }
        : generateNextProductIds(all);

      const slug = existing
        ? existing.slug
        : ensureUniqueSlug(
            slugifyText(input.title),
            all.map((p) => p.slug),
          );

      const resolvedQty = Math.max(
        0,
        Math.floor(
          input.stockQuantity ?? (input.inStock ? (existing?.stockQuantity ?? 1) : 0),
        ),
      );

      const product: StoredProduct = {
        ...(existing ?? {}),
        id: ids.productId,
        slug,
        title: input.title.trim(),
        titleAm: input.titleAm?.trim() || existing?.titleAm,
        category: input.category,
        priceUsd: Math.max(1, Number(input.priceUsd) || 1),
        currency: 'USD',
        originRegion: input.originRegion,
        artisanGroup: input.artisanGroup,
        materials: input.materials.length > 0 ? input.materials : ['Handmade'],
        images: [input.image],
        certificateId: ids.certificateId,
        inStock: resolvedQty > 0,
        stockQuantity: resolvedQty,
        featured: existing?.featured ?? false,
        description: input.description?.trim() || existing?.description,
        artisanStory: input.artisanStory?.trim() || existing?.artisanStory,
        specs: input.specs ?? existing?.specs,
        sellerSlug: input.sellerSlug,
      };

      const batchCode = `BATCH-${input.category.slice(0, 2).toUpperCase()}-${ids.productId.slice(-2)}`;
      const certBase = {
        productId: product.id,
        issuer: 'ETTE Quality & Origin Desk (Demo)',
        issuedAt: new Date().toISOString().slice(0, 10),
        status: 'VERIFIED' as const,
        batchCode,
      };

      const payloadSha256 = await sha256Hex(
        buildCanonicalPayload(ids.certificateId, certBase, product),
      );
      const certificate: Certificate = {
        ...certBase,
        payloadSha256,
      };

      const nextProducts = [
        ...customProducts.filter((p) => p.id !== product.id),
        product,
      ];
      customCerts[ids.certificateId] = certificate;

      writeJson(DEMO_STORAGE_KEYS.customProducts, nextProducts);
      writeJson(DEMO_STORAGE_KEYS.customCerts, customCerts);
      bump();

      return { product, certificate };
    },
    [bump],
  );

  const toggleStock = useCallback(
    (productId: string) => {
      const target = getAllProducts().find((p) => p.id === productId);
      if (!target) return;
      const customProducts = getCustomProducts();
      const nextInStock = !target.inStock;
      const nextQty = nextInStock
        ? Math.max(1, target.stockQuantity && target.stockQuantity > 0 ? target.stockQuantity : 5)
        : 0;
      const updated: StoredProduct = {
        ...target,
        inStock: nextInStock,
        stockQuantity: nextQty,
      };
      const next = [...customProducts.filter((p) => p.id !== productId), updated];
      writeJson(DEMO_STORAGE_KEYS.customProducts, next);
      bump();
    },
    [bump],
  );

  const deleteCustomProduct = useCallback(
    (productId: string) => {
      const customProducts = getCustomProducts();
      const target = customProducts.find((p) => p.id === productId);
      const nextProducts = customProducts.filter((p) => p.id !== productId);
      writeJson(DEMO_STORAGE_KEYS.customProducts, nextProducts);

      if (target) {
        const nextCerts = { ...getCustomCertificates() };
        delete nextCerts[target.certificateId];
        writeJson(DEMO_STORAGE_KEYS.customCerts, nextCerts);
      }
      bump();
    },
    [bump],
  );

  const updateSellerProfile = useCallback(
    (
      slug: string,
      patch: Partial<Omit<SellerProfile, 'slug' | 'ownerUserId' | 'joinedAt'>>,
    ): SellerProfile | null => {
      const current = getStoredSellers();
      const target = current.find((s) => s.slug === slug);
      if (!target) return null;
      const updated: SellerProfile = { ...target, ...patch };
      const next = current.map((s) => (s.slug === slug ? updated : s));
      setSellers(next);
      writeJson(DEMO_STORAGE_KEYS.sellers, next);
      bump();
      return updated;
    },
    [bump],
  );

  const value = useMemo<SellerStoreContextValue>(
    () => ({
      version,
      sellers,
      saveProduct,
      toggleStock,
      deleteCustomProduct,
      updateSellerProfile,
      refreshFromStorage,
    }),
    [
      version,
      sellers,
      saveProduct,
      toggleStock,
      deleteCustomProduct,
      updateSellerProfile,
      refreshFromStorage,
    ],
  );

  return (
    <SellerStoreContext.Provider value={value}>{children}</SellerStoreContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSellerStore() {
  const context = useContext(SellerStoreContext);
  if (!context) {
    throw new Error('useSellerStore must be used within a SellerStoreProvider');
  }
  return context;
}
