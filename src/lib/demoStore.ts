import {
  SEEDED_ORDERS,
  SEEDED_SELLERS,
  SEEDED_USERS,
} from '@/data/sellers';
import {
  DEMO_STORAGE_KEYS,
  type DemoOrder,
  type DemoSession,
  type DemoUser,
  type SellerProfile,
} from '@/types/demo';
import type { CertificateRegistry, Product } from '@/types/manifest';

export type StoredProduct = Product & {
  sellerSlug?: string;
};

export function readJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeJson<T>(key: string, value: T): boolean {
  if (typeof window === 'undefined') return false;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function getStoredUsers(): DemoUser[] {
  const stored = readJson<DemoUser[] | null>(DEMO_STORAGE_KEYS.users, null);
  if (!stored || !Array.isArray(stored) || stored.length === 0) {
    return [...SEEDED_USERS];
  }
  return stored;
}

export function getStoredSession(): DemoSession | null {
  return readJson<DemoSession | null>(DEMO_STORAGE_KEYS.session, null);
}

export function getStoredSellers(): SellerProfile[] {
  const stored = readJson<SellerProfile[] | null>(DEMO_STORAGE_KEYS.sellers, null);
  if (!stored || !Array.isArray(stored) || stored.length === 0) {
    return [...SEEDED_SELLERS];
  }
  return stored;
}

export function getCustomProducts(): StoredProduct[] {
  const stored = readJson<StoredProduct[] | null>(
    DEMO_STORAGE_KEYS.customProducts,
    null,
  );
  return Array.isArray(stored) ? stored : [];
}

export function getCustomCertificates(): CertificateRegistry {
  const stored = readJson<CertificateRegistry | null>(
    DEMO_STORAGE_KEYS.customCerts,
    null,
  );
  return stored && typeof stored === 'object' ? stored : {};
}

export function getStoredOrders(): DemoOrder[] {
  const stored = readJson<DemoOrder[] | null>(DEMO_STORAGE_KEYS.orders, null);
  if (!stored || !Array.isArray(stored)) {
    return [...SEEDED_ORDERS];
  }
  return stored;
}

export function slugifyText(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

export function ensureUniqueSlug(base: string, existing: readonly string[]): string {
  const clean = slugifyText(base) || 'artisan-shop';
  const taken = new Set(existing);
  if (!taken.has(clean)) return clean;
  let counter = 2;
  while (taken.has(`${clean}-${counter}`)) counter += 1;
  return `${clean}-${counter}`;
}

export function generateNextProductIds(
  existingProducts: readonly Product[],
): { productId: string; certificateId: string } {
  let maxNum = 6;
  for (const item of existingProducts) {
    const skuMatch = item.id.match(/(\d+)$/);
    const certMatch = item.certificateId.match(/(\d+)$/);
    if (skuMatch) maxNum = Math.max(maxNum, Number.parseInt(skuMatch[1], 10));
    if (certMatch) maxNum = Math.max(maxNum, Number.parseInt(certMatch[1], 10));
  }
  const next = String(maxNum + 1).padStart(4, '0');
  return {
    productId: `ETTE-2026-${next}`,
    certificateId: `CERT-ETTE-${next}`,
  };
}

/**
 * Resizes and compresses a local image upload to JPEG Data URL
 * so it fits comfortably inside browser localStorage.
 */
export async function readAndResizeImageFile(
  file: File,
  maxWidth = 900,
  quality = 0.78,
): Promise<string> {
  const rawUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Invalid image'));
    el.src = rawUrl;
  });

  const scale = img.width > maxWidth ? maxWidth / img.width : 1;
  const width = Math.max(1, Math.round(img.width * scale));
  const height = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return rawUrl;

  ctx.drawImage(img, 0, 0, width, height);
  return canvas.toDataURL('image/jpeg', quality);
}

/** Wipes all V2 demo keys and reloads clean seeded baseline data. */
export function resetAllDemoData(): void {
  if (typeof window === 'undefined') return;
  try {
    for (const key of Object.values(DEMO_STORAGE_KEYS)) {
      localStorage.removeItem(key);
    }
  } catch {
    // Ignore storage errors
  }
}
