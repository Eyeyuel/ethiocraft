import { Award, ScanLine, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import {
  VERIFICATION_STEPS,
  type VerificationStep,
  type VerificationStepIcon,
} from '@/data/landing';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';

export interface HowItWorksSectionProps {
  readonly className?: string;
}

const ICON_MAP: Record<VerificationStepIcon, typeof ScanLine> = {
  scan: ScanLine,
  shield: ShieldCheck,
  award: Award,
};

const TONE_CLASS: Record<VerificationStep['tone'], string> = {
  primary: 'text-primary',
  verified: 'text-verified',
  accent: 'text-accent',
};

export function HowItWorksSection({ className }: HowItWorksSectionProps) {
  const { t } = useLanguage();

  const copyMap = {
    step1: { title: t.howItWorks.step1Title, body: t.howItWorks.step1Body },
    step2: { title: t.howItWorks.step2Title, body: t.howItWorks.step2Body },
    step3: { title: t.howItWorks.step3Title, body: t.howItWorks.step3Body },
  };

  return (
    <section
      id="how-it-works"
      className={cn(
        'border-y border-border bg-surface-muted/60 py-10 dark:bg-surface-muted/40 sm:py-12',
        className,
      )}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex flex-col justify-between gap-2 sm:mb-8 md:flex-row md:items-end md:gap-4">
          <div>
            <h2 className="font-display text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink sm:text-[36px] sm:leading-[42px] sm:tracking-[-0.5px]">
              {t.howItWorks.title}
            </h2>
            <p className="mt-1 text-sm leading-[22px] text-ink-muted">
              {t.howItWorks.subtitle}
            </p>
          </div>
          <span className="font-mono text-xs font-medium text-ink-muted">
            {t.howItWorks.pattern}
          </span>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-6 md:grid-cols-3">
          {VERIFICATION_STEPS.map((step, index) => {
            const Icon = ICON_MAP[step.icon];
            const copy = copyMap[step.id];
            return (
              <motion.article
                key={step.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.28,
                  delay: index * 0.06,
                  ease: [0.2, 0, 0, 1],
                }}
                className="flex h-full flex-col gap-2 rounded-[var(--radius-lg)] border border-border bg-surface p-6"
              >
                <header className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold leading-[26px] text-ink">
                    {copy.title}
                  </h3>
                  <Icon
                    className={cn('h-[22px] w-[22px] shrink-0', TONE_CLASS[step.tone])}
                    aria-hidden="true"
                  />
                </header>
                <p className="text-sm leading-[22px] text-ink-muted">{copy.body}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
