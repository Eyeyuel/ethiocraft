import type { DemoOrder, DemoUser, SellerProfile } from '@/types/demo';

export const SEEDED_USERS: readonly DemoUser[] = [
  {
    id: 'user-seller-tana',
    fullName: 'Lake Tana Weavers Cooperative',
    email: 'seller@ethiocraft.demo',
    demoPassword: 'demo1234',
    role: 'seller',
    sellerSlug: 'lake-tana-weavers',
    createdAt: '2026-10-12T08:00:00.000Z',
  },
  {
    id: 'user-buyer-abebe',
    fullName: 'Abebe Kebede',
    email: 'buyer@ethiocraft.demo',
    demoPassword: 'demo1234',
    role: 'buyer',
    createdAt: '2026-11-02T10:15:00.000Z',
  },
];

export const SEEDED_SELLERS: readonly SellerProfile[] = [
  {
    slug: 'lake-tana-weavers',
    ownerUserId: 'user-seller-tana',
    shopName: 'Lake Tana Weavers Cooperative',
    shopNameAm: 'የጣና ሐይቅ ሸማኔዎች ህብረት ስራ ማህበር',
    region: 'Amhara (Gondar)',
    regionAm: 'አማራ (ጎንደር)',
    story:
      'Founded by 24 master weavers outside Gondar, spinning highland cotton by hand and dyeing each tibeb border thread in small botanical vats.',
    storyAm:
      'ከጎንደር ከተማ አጠገብ በ24 ባለሙያ ሸማኔዎች የተመሰረተ ማህበር — የሀገር ውስጥ ጥጥን በእጅ በመፍተል እና በተፈጥሮ ቀለም በማቅለም ጥራት ያላቸውን ሸማዎች ያዘጋጃል።',
    bannerImage: '/images/hero_artisan_loom.jpg',
    joinedAt: '2026-10-12',
    verifiedDemo: true,
  },
  {
    slug: 'gibe-valley-potters',
    ownerUserId: 'user-seller-gibe',
    shopName: 'Gibe Valley Potters Collective',
    shopNameAm: 'የጊቤ ሸለቆ ሸክላ ሰሪዎች ማህበር',
    region: 'Oromia (Jimma)',
    regionAm: 'ኦሮሚያ (ጅማ)',
    story:
      'Women potters along the Gibe Valley coil, burnish, and pit-fire river clay into heirloom coffee-ceremony vessels.',
    storyAm:
      'የጊቤ ሸለቆ ሴት ሸክላ ሰሪዎች ለቡና ስነ-ስርዓት ሙቀትን ጠብቆ የሚቆይ ጠንካራ ጀበና ያመርታሉ።',
    bannerImage: '/images/craft_jebena_pottery.jpg',
    joinedAt: '2026-10-20',
    verifiedDemo: true,
  },
  {
    slug: 'lasta-heritage-silversmiths',
    ownerUserId: 'user-seller-lasta',
    shopName: 'Lasta Heritage Silversmiths',
    shopNameAm: 'የላስታ ቅርስ ብር አንጥረኞች',
    region: 'Amhara (Lalibela)',
    regionAm: 'አማራ (ላሊበላ)',
    story:
      'Family benches near the rock-hewn churches preserving century-old filigree wire and lost-wax silverwork.',
    storyAm:
      'ከላሊበላ ውቅር አብያተ ክርስቲያናት አቅራቢያ ረጅም ታሪክ ያለውን የብር ስራ ጥበብ ጠብቀው እየሰሩ ይገኛሉ።',
    bannerImage: '/images/craft_lalibela_cross.jpg',
    joinedAt: '2026-10-25',
    verifiedDemo: true,
  },
  {
    slug: 'jugol-womens-basketry',
    ownerUserId: 'user-seller-jugol',
    shopName: "Jugol Women's Basketry Guild",
    shopNameAm: 'የጀጎል ሴቶች መሶብ ሰሪዎች ማህበር',
    region: 'Harari (Harar)',
    regionAm: 'ሀረሪ (ሀረር)',
    story:
      'Artisans inside the historic walled city of Jugol weaving tight coiled mesob baskets colored with plant dyes.',
    storyAm:
      'በታሪካዊቷ የጀጎል ከተማ ውስጥ ሴት የእጅ ባለሙያዎች የሚበረክት እና ውብ መሶብ ያዘጋጃሉ።',
    bannerImage: '/images/craft_harar_basket.jpg',
    joinedAt: '2026-11-01',
    verifiedDemo: true,
  },
  {
    slug: 'rift-valley-leatherworks',
    ownerUserId: 'user-seller-rift',
    shopName: 'Rift Valley Leatherworks Studio',
    shopNameAm: 'የስምጥ ሸለቆ የቆዳ ስራ ስቱዲዮ',
    region: 'Oromia (Adama)',
    regionAm: 'ኦሮሚያ (አዳማ)',
    story:
      'Small vegetable-tanning workshops in Adama crafting hand-tooled, saddle-stitched leather goods.',
    storyAm:
      'በአዳማ ከሚገኙ አነስተኛ የቆዳ መልፊያዎች ጋር በመተባበር ጥራት ያላቸውን የቆዳ ቦርሳዎች ያመርታል።',
    bannerImage: '/images/craft_leather_tote.jpg',
    joinedAt: '2026-11-05',
    verifiedDemo: true,
  },
  {
    slug: 'awasa-highland-woodcarvers',
    ownerUserId: 'user-seller-awasa',
    shopName: 'Awasa Highland Woodcarvers',
    shopNameAm: 'የሀዋሳ ደጋማ እንጨት ቀራጮች',
    region: 'Sidama (Hawassa)',
    regionAm: 'ሲዳማ (ሀዋሳ)',
    story:
      'Highland woodcarvers adze-carving small seasonal runs of coffee stools from salvaged wanza hardwood.',
    storyAm:
      'ከሀዋሳ በላይ ባሉ ደጋማ ቦታዎች የሚገኙ የእንጨት ቀራጮች እያንዳንዱን በርጩማ ከአንድ የዋንዛ ግንድ ይቀርጹታል።',
    bannerImage: '/images/craft_wooden_stool.jpg',
    joinedAt: '2026-11-10',
    verifiedDemo: true,
  },
];

/** Maps static seed product IDs in `products.json` to their cooperative slug. */
export const STATIC_PRODUCT_SELLER_MAP: Readonly<Record<string, string>> = {
  'ETTE-2026-0001': 'lake-tana-weavers',
  'ETTE-2026-0002': 'gibe-valley-potters',
  'ETTE-2026-0003': 'lasta-heritage-silversmiths',
  'ETTE-2026-0004': 'jugol-womens-basketry',
  'ETTE-2026-0005': 'rift-valley-leatherworks',
  'ETTE-2026-0006': 'awasa-highland-woodcarvers',
};

export const PRESET_CRAFT_IMAGES: readonly { readonly path: string; readonly label: string }[] = [
  { path: '/images/craft_shemma_shawl.jpg', label: 'Shemma Shawl' },
  { path: '/images/hero_artisan_loom.jpg', label: 'Artisan Loom' },
  { path: '/images/craft_jebena_pottery.jpg', label: 'Black Clay Jebena' },
  { path: '/images/craft_lalibela_cross.jpg', label: 'Filigree Cross' },
  { path: '/images/craft_harar_basket.jpg', label: 'Harar Mesob' },
  { path: '/images/craft_leather_tote.jpg', label: 'Leather Tote' },
  { path: '/images/craft_wooden_stool.jpg', label: 'Wooden Stool' },
];

export const ETHIOPIAN_REGIONS: readonly string[] = [
  'Addis Ababa',
  'Amhara (Gondar)',
  'Amhara (Lalibela)',
  'Oromia (Jimma)',
  'Oromia (Adama)',
  'Harari (Harar)',
  'Sidama (Hawassa)',
  'Tigray (Axum)',
  'SNNPR (Arba Minch)',
  'Dire Dawa',
];

export const CRAFT_CATEGORIES: readonly string[] = [
  'Textiles',
  'Pottery',
  'Metalwork',
  'Basketry',
  'Leather',
  'Woodwork',
];

export const SEEDED_ORDERS: readonly DemoOrder[] = [
  {
    referenceId: 'DEMO-ORD-2026-0412',
    buyerUserId: 'user-buyer-abebe',
    customerName: 'Abebe Kebede',
    customerEmail: 'buyer@ethiocraft.demo',
    cityRegion: 'Addis Ababa, Bole',
    note: 'Please include care card inside package.',
    items: [
      {
        productId: 'ETTE-2026-0001',
        sellerSlug: 'lake-tana-weavers',
        certificateId: 'CERT-ETTE-0001',
        title: 'Handwoven Shemma Shawl',
        unitPriceUsd: 85,
        quantity: 1,
      },
    ],
    subtotalUsd: 85,
    status: 'ordered',
    createdAt: '2026-12-20T09:30:00.000Z',
  },
  {
    referenceId: 'DEMO-ORD-2026-0389',
    buyerUserId: 'user-buyer-abebe',
    customerName: 'Sara Tadesse',
    customerEmail: 'sara@ethiocraft.demo',
    cityRegion: 'Bahir Dar',
    items: [
      {
        productId: 'ETTE-2026-0001',
        sellerSlug: 'lake-tana-weavers',
        certificateId: 'CERT-ETTE-0001',
        title: 'Handwoven Shemma Shawl',
        unitPriceUsd: 85,
        quantity: 2,
      },
    ],
    subtotalUsd: 170,
    status: 'shipped_with_tag',
    createdAt: '2026-12-16T14:20:00.000Z',
    shippedAt: '2026-12-17T11:05:00.000Z',
  },
  {
    referenceId: 'DEMO-ORD-2026-0341',
    buyerUserId: 'user-buyer-abebe',
    customerName: 'Dawit Bekele',
    customerEmail: 'dawit@ethiocraft.demo',
    cityRegion: 'Addis Ababa, Kazanchis',
    items: [
      {
        productId: 'ETTE-2026-0001',
        sellerSlug: 'lake-tana-weavers',
        certificateId: 'CERT-ETTE-0001',
        title: 'Handwoven Shemma Shawl',
        unitPriceUsd: 85,
        quantity: 1,
      },
    ],
    subtotalUsd: 85,
    status: 'verified_received',
    createdAt: '2026-12-09T08:45:00.000Z',
    shippedAt: '2026-12-10T10:00:00.000Z',
    verifiedAt: '2026-12-12T16:15:00.000Z',
  },
];
