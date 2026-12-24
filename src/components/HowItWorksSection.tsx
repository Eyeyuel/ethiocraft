import { motion } from 'motion/react';
import { VERIFICATION_STEPS } from '@/data/landing';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';

export interface HowItWorksSectionProps {
  readonly className?: string;
}

export function HowItWorksSection({ className }: HowItWorksSectionProps) {
  const { t } = useLanguage();

  const steps = [
    {
      id: VERIFICATION_STEPS[0].id,
      eyebrow: '01 / SCAN OR LOOKUP',
      eyebrowClass: 'text-primary',
      title: t.howItWorks.step1Title,
      body: t.howItWorks.step1Body,
    },
    {
      id: VERIFICATION_STEPS[1].id,
      eyebrow: '02 / STATIC SHA-256 SEAL',
      eyebrowClass: 'text-primary',
      title: t.howItWorks.step2Title,
      body: t.howItWorks.step2Body,
    },
    {
      id: VERIFICATION_STEPS[2].id,
      eyebrow: '03 / BUYER VERIFICATION',
      eyebrowClass: 'text-verified',
      title: t.howItWorks.step3Title,
      body: t.howItWorks.step3Body,
    },
  ];

  return (
    <section
      id="how-it-works"
      className={cn(
        'mx-auto w-full max-w-[1440px] border-b border-border px-4 py-10 sm:px-6 sm:py-12 lg:px-8',
        className,
      )}
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
        {steps.map((step, index) => (
          <motion.article
            key={step.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.25,
              delay: index * 0.05,
              ease: [0.2, 0, 0, 1],
            }}
            className={cn(
              'flex flex-col gap-1.5',
              index === 0 && 'md:pr-8',
              index === 1 && 'md:px-8',
              index === 2 && 'md:pl-8',
            )}
          >
            <span
              className={cn(
                'font-mono text-xs font-medium tabular-nums',
                step.eyebrowClass,
              )}
            >
              {step.eyebrow}
            </span>
            <h2 className="font-display text-xl font-semibold leading-[26px] text-ink">
              {step.title}
            </h2>
            <p className="text-sm leading-[22px] text-ink-muted">{step.body}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
