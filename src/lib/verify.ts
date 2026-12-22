import certificatesData from '@/data/certificates.json';
import productsData from '@/data/products.json';
import { getCustomCertificates, getCustomProducts } from '@/lib/demoStore';
import type {
  Certificate,
  CertificateRegistry,
  Product,
  VerificationResult,
} from '@/types/manifest';

/** Allowlist regex from EthioCraft MVP System Documentation Section 5 */
export const CODE_PATTERN = /^[A-Z0-9-]{4,32}$/;

/** Number of leading hex characters used in `?sig=<shortHash>` QR URLs */
export const SHORT_HASH_LENGTH = 12;

const staticProducts = productsData as Product[];
const staticCertificates = certificatesData as CertificateRegistry;

function getMergedProducts(): Product[] {
  const byId = new Map<string, Product>();
  for (const item of staticProducts) byId.set(item.id, item);
  for (const item of getCustomProducts()) byId.set(item.id, item);
  return Array.from(byId.values());
}

function getMergedCertificates(): CertificateRegistry {
  return {
    ...staticCertificates,
    ...getCustomCertificates(),
  };
}

export function normalizeCode(raw: string): string {
  return raw.trim().toUpperCase();
}

export function isValidCodeFormat(raw: string): boolean {
  return CODE_PATTERN.test(normalizeCode(raw));
}

/**
 * Parses a raw scanned QR payload (full HTTPS URL, relative `/verify/...` path,
 * or plain certificate/SKU code) into `{ code, sig }`.
 */
export function parseQrPayload(raw: string): { code: string; sig?: string } {
  const trimmed = raw.trim();
  if (!trimmed) return { code: '' };

  try {
    const candidate = /^https?:\/\//i.test(trimmed)
      ? new URL(trimmed)
      : trimmed.startsWith('/')
        ? new URL(trimmed, 'https://placeholder.local')
        : null;

    if (candidate) {
      const match = candidate.pathname.match(/\/verify\/([^/?#]+)/i);
      if (match) {
        const sig = candidate.searchParams.get('sig');
        return {
          code: decodeURIComponent(match[1]),
          sig: sig ? sig.trim().toLowerCase() : undefined,
        };
      }
    }
  } catch {
    // Fall through to plain-code parsing
  }

  return { code: trimmed };
}

export function buildVerifyPath(certificateId: string, sig?: string): string {
  const encoded = encodeURIComponent(normalizeCode(certificateId));
  return sig ? `/verify/${encoded}?sig=${encodeURIComponent(sig)}` : `/verify/${encoded}`;
}

export function formatShortDigest(sha256: string): string {
  if (!sha256 || sha256.startsWith('REPLACE_')) return 'pending';
  return `${sha256.slice(0, 4)}...${sha256.slice(-4)}`;
}

/**
 * Canonical payload serialized deterministically for SHA-256 verification.
 * Must stay identical to `scripts/generate-manifest-hashes.mjs`.
 */
export function buildCanonicalPayload(
  certificateId: string,
  cert: Pick<Certificate, 'productId' | 'issuer' | 'issuedAt' | 'status' | 'batchCode'>,
  product?: Pick<Product, 'id' | 'slug' | 'title' | 'originRegion' | 'artisanGroup'>,
): string {
  return JSON.stringify({
    certificateId,
    productId: cert.productId,
    issuer: cert.issuer,
    issuedAt: cert.issuedAt,
    status: cert.status,
    batchCode: cert.batchCode,
    product: product
      ? {
          id: product.id,
          slug: product.slug,
          title: product.title,
          originRegion: product.originRegion,
          artisanGroup: product.artisanGroup,
        }
      : null,
  });
}

export async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

export function getShortHash(sha256: string): string {
  return sha256.slice(0, SHORT_HASH_LENGTH).toLowerCase();
}

/**
 * Accepts either a certificate ID (e.g. CERT-ETTE-0001) or a product SKU
 * (e.g. ETTE-2026-0001) and resolves across static + localStorage demo manifests.
 */
function lookupRecord(normalizedCode: string): {
  certificateId?: string;
  certificate?: Certificate;
  product?: Product;
} {
  const certificates = getMergedCertificates();
  const products = getMergedProducts();

  const directCert = certificates[normalizedCode];
  if (directCert) {
    const product = products.find((p) => p.id === directCert.productId);
    return { certificateId: normalizedCode, certificate: directCert, product };
  }

  const productBySku = products.find((p) => p.id.toUpperCase() === normalizedCode);
  if (productBySku) {
    const cert = certificates[productBySku.certificateId];
    return {
      certificateId: productBySku.certificateId,
      certificate: cert,
      product: productBySku,
    };
  }

  return {};
}

export async function verifyCode(
  rawCode: string,
  rawSig?: string | null,
): Promise<VerificationResult> {
  const normalizedCode = normalizeCode(rawCode);
  const providedSig = rawSig ? rawSig.trim().toLowerCase() : undefined;

  if (!CODE_PATTERN.test(normalizedCode)) {
    return { outcome: 'invalid_format', normalizedCode, providedSig };
  }

  const { certificateId, certificate, product } = lookupRecord(normalizedCode);

  if (!certificateId || !certificate) {
    return { outcome: 'unknown', normalizedCode, providedSig };
  }

  const computedSha256 = await sha256Hex(
    buildCanonicalPayload(certificateId, certificate, product),
  );
  const expectedShortHash = getShortHash(computedSha256);

  const manifestIntact =
    certificate.payloadSha256.toLowerCase() === computedSha256.toLowerCase();

  if (!manifestIntact || certificate.status !== 'VERIFIED') {
    return {
      outcome: 'mismatch',
      normalizedCode,
      certificateId,
      certificate,
      product,
      expectedShortHash,
      providedSig,
      computedSha256,
    };
  }

  if (providedSig) {
    const sigMatches = providedSig === expectedShortHash;
    return {
      outcome: sigMatches ? 'verified' : 'mismatch',
      normalizedCode,
      certificateId,
      certificate,
      product,
      expectedShortHash,
      providedSig,
      computedSha256,
    };
  }

  return {
    outcome: 'verified_no_sig',
    normalizedCode,
    certificateId,
    certificate,
    product,
    expectedShortHash,
    computedSha256,
  };
}
