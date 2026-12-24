export type CertificateStatus = 'VERIFIED' | 'REVOKED';

export interface Product {
  id: string;
  slug: string;
  title: string;
  titleAm?: string;
  category: string;
  categoryAm?: string;
  priceUsd: number;
  currency: 'USD';
  originRegion: string;
  originRegionAm?: string;
  artisanGroup: string;
  artisanGroupAm?: string;
  materials: string[];
  materialsAm?: string[];
  images: string[];
  certificateId: string;
  inStock: boolean;
  stockQuantity?: number;
  featured?: boolean;
  description?: string;
  descriptionAm?: string;
  artisanStory?: string;
  artisanStoryAm?: string;
  specs?: Record<string, string>;
  specsAm?: Record<string, string>;
}

export interface Certificate {
  productId: string;
  issuer: string;
  issuedAt: string;
  status: CertificateStatus;
  batchCode: string;
  payloadSha256: string;
}

export type CertificateRegistry = Record<string, Certificate>;

export interface CartItem {
  productId: string;
  quantity: number;
}

export type VerificationOutcome =
  | 'verified'
  | 'verified_no_sig'
  | 'mismatch'
  | 'unknown'
  | 'invalid_format';

export interface VerificationResult {
  outcome: VerificationOutcome;
  normalizedCode: string;
  certificateId?: string;
  certificate?: Certificate;
  product?: Product;
  expectedShortHash?: string;
  providedSig?: string;
  computedSha256?: string;
}
