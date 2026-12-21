export const en = {
  brand: {
    name: 'EthioCraft',
    subtitle: 'Verify & Market',
    partner: 'Target Partner: ETTE (KAMA Track)',
    version: 'v1.0 MVP',
  },
  demoBanner: {
    label: 'Demo / Prototype Registry',
    note: 'Static SHA-256 verification & simulated cart inquiry (no live charge)',
    shortNote: 'No live charge',
  },
  nav: {
    home: 'Home',
    catalog: 'Catalog',
    verify: 'Verify',
    qrCards: 'QR Cards',
    cart: 'Bag',
    openBagAria: 'Open shopping bag',
  },
  theme: {
    light: 'Light',
    dark: 'Dark',
    system: 'System',
    toggleAria: 'Toggle color theme',
  },
  lang: {
    label: 'Switch language between English and Amharic',
    toggleDesktop: 'EN / አማ',
    toggleMobile: 'አማ',
  },
  hero: {
    badge: 'ETTE Quality & Origin Desk • KAMA Track',
    badgeShort: 'ETTE Quality & Origin Desk',
    title: 'Authentic Ethiopian crafts, cryptographically verified.',
    description:
      'Discover handwoven textiles, black clay pottery, and filigree metalwork from regional Ethiopian cooperatives—each paired with a scannable Digital Authenticity Passport.',
    descriptionShort:
      "Browse regional cooperative crafts and scan QR codes to inspect each piece's Digital Authenticity Passport.",
    ctaScan: 'Scan Craft QR',
    ctaBrowse: 'Browse Catalog',
    lookupLabel: 'Quick Certificate Lookup',
    lookupPlaceholder: 'Enter code (e.g. CERT-ETTE-0001)',
    lookupButton: 'Verify Code',
    lookupInvalid: 'Enter 4–32 letters, numbers, or hyphens.',
    imageAlt:
      'Ethiopian master weaver working with hand-spun cotton and indigo tibeb border on a traditional wooden loom',
    digestLabel: 'SHA-256 Digest',
    verifiedBadge: 'Verified',
  },
  howItWorks: {
    title: 'How verification works',
    subtitle:
      'Deterministic client-side integrity checks against static ETTE demo manifests.',
    pattern: '/verify/[code]?sig=<12-char-sha256>',
    step1Title: 'Scan or Enter Code',
    step1Body:
      'Use your device camera, upload a QR card image, or enter a printed serial code if camera access is unavailable.',
    step2Title: 'SHA-256 Digest Check',
    step2Body:
      'Web Crypto verifies the payload digest against the static certificate registry to detect tampered or unknown tags.',
    step3Title: 'Authenticity Passport',
    step3Body:
      "Inspect the craft's origin region, cooperative story, batch code, and issue date before placing a demo inquiry.",
  },
  featured: {
    title: 'Featured crafts',
    subtitle: 'Curated pieces from certified Ethiopian artisan cooperatives.',
    exploreAll: 'Explore full catalog',
    viewAllShort: 'View all',
    addToBag: 'Add to Bag',
    addedToast: 'Added to your demo bag',
    outOfStock: 'Out of Stock',
    verifiedBadge: 'Verified',
  },
  routes: {
    home: 'Landing & featured crafts',
    catalog: 'Filterable catalog & search',
    productDetail: 'Product specs, artisan story & verify link',
    cart: 'Local cart summary & demo checkout',
    verify: 'Camera QR scan, image upload & manual entry',
    passport: 'Digital Authenticity Passport',
    qrCards: 'Printable demo QR sheet',
    notFound: 'Page not found',
  },
  verifyStatus: {
    verified: 'Verified Authentic',
    verified_no_sig: 'Found (Manual Lookup)',
    mismatch: 'Signature Mismatch / Tampered',
    unknown: 'Unknown Certificate Code',
    invalid_format: 'Invalid Code Format',
  },
  footer: {
    pilotTitle: 'Pilot Roadmap:',
    pilotNote:
      'Production upgrades add ETTE API & ERP inventory sync, server-side HSM signing, per-unit scan tracking, tamper-evident NFC/QR seals, and escrow checkout.',
    pilotNoteShort:
      'ETTE API sync, HSM signing, per-unit scan tracking & escrow checkout.',
    registryNote: 'Zero-Backend Static Registry • Demo Only',
  },
} as const;

export type TranslationDictionary = {
  [K in keyof typeof en]: {
    [P in keyof (typeof en)[K]]: string;
  };
};
