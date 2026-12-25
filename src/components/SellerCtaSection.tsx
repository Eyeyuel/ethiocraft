import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';

export interface SellerCtaSectionProps {
  readonly className?: string;
}

export function SellerCtaSection({ className }: SellerCtaSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="seller-cta-heading"
      className={cn(
        'mx-auto w-full max-w-[1440px] border-t border-border px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8',
        className,
      )}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.38, ease: [0.2, 0, 0, 1] }}
        className="flex flex-col justify-between gap-6 rounded-[var(--radius-lg)] border border-border bg-surface-muted p-6 sm:p-10 lg:flex-row lg:items-center lg:p-12"
      >
        <div className="flex max-w-2xl flex-col gap-2">
          <h2
            id="seller-cta-heading"
            className="font-display text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink sm:text-[36px] sm:leading-[42px] sm:tracking-[-0.5px]"
          >
            {t.sellerCta.title}
          </h2>
          <p className="text-sm leading-[22px] text-ink-muted sm:text-base sm:leading-[26px]">
            {t.sellerCta.body}
          </p>
        </div>

        <div className="flex flex-col gap-2.5 shrink-0 sm:flex-row sm:items-center">
          <Button asChild className="h-11 rounded-[var(--radius-sm)] px-6">
            <Link to="/signup">{t.sellerCta.primary}</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 rounded-[var(--radius-sm)] bg-surface px-5"
          >
            <Link to="/login">{t.sellerCta.secondary}</Link>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
