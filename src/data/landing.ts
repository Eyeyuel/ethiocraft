export const HERO_MEDIA = {
  image: '/images/hero_artisan_loom.jpg',
  featuredCertificateId: 'CERT-ETTE-0001',
} as const;

export type VerificationStepIcon = 'scan' | 'shield' | 'award';

export interface VerificationStep {
  readonly id: 'step1' | 'step2' | 'step3';
  readonly icon: VerificationStepIcon;
  readonly tone: 'primary' | 'verified' | 'accent';
}

export const VERIFICATION_STEPS: readonly VerificationStep[] = [
  { id: 'step1', icon: 'scan', tone: 'primary' },
  { id: 'step2', icon: 'shield', tone: 'verified' },
  { id: 'step3', icon: 'award', tone: 'accent' },
] as const;

export interface CraftDiscipline {
  readonly key: 'textiles' | 'pottery' | 'metalwork' | 'basketry' | 'leather' | 'woodwork';
  readonly category: string;
  readonly image: string;
}

export const CRAFT_DISCIPLINES: readonly CraftDiscipline[] = [
  { key: 'textiles', category: 'Textiles', image: '/images/craft_shemma_shawl.jpg' },
  { key: 'pottery', category: 'Pottery', image: '/images/craft_jebena_pottery.jpg' },
  { key: 'metalwork', category: 'Metalwork', image: '/images/craft_lalibela_cross.jpg' },
  { key: 'basketry', category: 'Basketry', image: '/images/craft_harar_basket.jpg' },
  { key: 'leather', category: 'Leather', image: '/images/craft_leather_tote.jpg' },
  { key: 'woodwork', category: 'Woodwork', image: '/images/craft_wooden_stool.jpg' },
] as const;

export const SPOTLIGHT_COOPERATIVE_SLUGS = {
  featured: 'lake-tana-weavers',
  secondary: [
    'gibe-valley-potters',
    'lasta-heritage-silversmiths',
    'jugol-womens-basketry',
  ],
} as const;
