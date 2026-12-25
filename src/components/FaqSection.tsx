import { ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';

export interface FaqSectionProps {
  readonly className?: string;
}

export function FaqSection({ className }: FaqSectionProps) {
  const { t } = useLanguage();

  const items = [
    { key: 'q1', q: t.faq.items.q1, a: t.faq.items.a1, defaultOpen: true },
    { key: 'q2', q: t.faq.items.q2, a: t.faq.items.a2, defaultOpen: false },
    { key: 'q3', q: t.faq.items.q3, a: t.faq.items.a3, defaultOpen: false },
    { key: 'q4', q: t.faq.items.q4, a: t.faq.items.a4, defaultOpen: false },
  ];

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className={cn(
        'mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8',
        className,
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.38, ease: [0.2, 0, 0, 1] }}
        className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <div className="flex flex-col gap-2 lg:col-span-4">
          <h2
            id="faq-heading"
            className="font-display text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink sm:text-[36px] sm:leading-[42px] sm:tracking-[-0.5px]"
          >
            {t.faq.title}
          </h2>
          <p className="text-sm leading-[22px] text-ink-muted sm:text-base sm:leading-[26px]">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border lg:col-span-8">
          {items.map((item) => (
            <details
              key={item.key}
              open={item.defaultOpen}
              className="faq-item py-4 sm:py-5"
            >
              <summary className="flex cursor-pointer items-center gap-3 text-base font-semibold leading-6 text-ink transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <ChevronDown
                  className="faq-chevron h-5 w-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>{item.q}</span>
              </summary>
              <p className="pl-8 pt-2.5 text-sm leading-[22px] text-ink-muted sm:text-[15px] sm:leading-6">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
