export type DemoRole = 'seller' | 'buyer';

export interface DemoUser {
  readonly id: string;
  readonly fullName: string;
  readonly email: string;
  /** Demo-only password stored in browser localStorage — NEVER real auth */
  readonly demoPassword: string;
  readonly role: DemoRole;
  readonly sellerSlug?: string;
  readonly createdAt: string;
}

export interface DemoSession {
  readonly userId: string;
  readonly signedInAt: string;
}

export interface SellerProfile {
  readonly slug: string;
  readonly ownerUserId: string;
  readonly shopName: string;
  readonly shopNameAm?: string;
  readonly region: string;
  readonly regionAm?: string;
  readonly story: string;
  readonly storyAm?: string;
  readonly bannerImage: string;
  readonly joinedAt: string;
  readonly verifiedDemo: boolean;
}

export type OrderStatus =
  | 'ordered'
  | 'shipped_with_tag'
  | 'verified_received';

export interface DemoOrderItem {
  readonly productId: string;
  readonly sellerSlug: string;
  readonly certificateId: string;
  readonly title: string;
  readonly unitPriceUsd: number;
  readonly quantity: number;
}

export interface DemoOrder {
  readonly referenceId: string;
  readonly buyerUserId?: string;
  readonly customerName: string;
  readonly customerEmail: string;
  readonly cityRegion: string;
  readonly note?: string;
  readonly items: readonly DemoOrderItem[];
  readonly subtotalUsd: number;
  readonly status: OrderStatus;
  readonly createdAt: string;
  readonly shippedAt?: string;
  readonly verifiedAt?: string;
}

export const DEMO_STORAGE_KEYS = {
  users: 'ethiocraft-users',
  session: 'ethiocraft-session',
  sellers: 'ethiocraft-sellers',
  customProducts: 'ethiocraft-custom-products',
  customCerts: 'ethiocraft-custom-certs',
  orders: 'ethiocraft-orders',
  cart: 'ethiocraft-cart',
  lastOrder: 'ethiocraft-last-order',
  scanHistory: 'ethiocraft-scan-history',
} as const;
