export const en = {
  brand: {
    name: 'EthioCraft',
    subtitle: 'Verify & Market',
    partner: 'ETTE • KAMA Track',
  },
  demoBanner: {
    label: 'Demo / Prototype Registry',
    note: 'Zero-backend static MVP — no live payments or real authentication.',
  },
  nav: {
    home: 'Home',
    catalog: 'Catalog',
    verify: 'Verify',
    qrCards: 'QR Cards',
    cart: 'Bag',
  },
  theme: {
    light: 'Light',
    dark: 'Dark',
    system: 'System',
    toggleAria: 'Toggle color theme',
  },
  lang: {
    label: 'Language',
    english: 'English',
    amharic: 'አማርኛ',
  },
  setup: {
    badge: 'Foundation Ready',
    title: 'Project setup complete.',
    description:
      'Vite, React, TypeScript, Tailwind CSS v4, Motion animations, Radix UI primitives, QR tooling, SHA-256 verification, light/dark themes, and English/Amharic fonts are wired and ready for feature build-out.',
    sampleCheckLabel: 'Run Sample Verification',
    browseCatalog: 'Open Catalog Route',
    testToast: 'Test Toast',
    toastMessage: 'EthioCraft UI foundation is ready.',
    routesHeading: 'Scaffolded Routes',
    manifestHeading: 'Seeded Manifest Sample',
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
    pilotTitle: 'Pilot Roadmap',
    pilotNote:
      'This static demo simulates verification client-side using static JSON manifests and SHA-256 digests. Post-MVP pilot phases add ETTE API/ERP integration, server-side HSM signing, per-unit scan anomaly alerts, tamper-evident tags, and escrow checkout.',
  },
} as const;

export type TranslationDictionary = {
  [K in keyof typeof en]: {
    [P in keyof (typeof en)[K]]: string;
  };
};
