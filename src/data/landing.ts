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
