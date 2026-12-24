import { BadgeCheck, ScanLine } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { HERO_MEDIA } from '@/data/landing';
import { useQuickLookup } from '@/hooks/useQuickLookup';
import { useLanguage } from '@/i18n/LanguageContext';
import type { Certificate, Product } from '@/types/manifest';

export interface HeroSectionProps {
  readonly featuredProduct: Product;
  readonly featuredCertificate: Certificate;
}

export function HeroSection({
  featuredProduct,
  featuredCertificate,
}: HeroSectionProps) {
  const { t } = useLanguage();
  const { code, hasError, handleChange, handleSubmit } = useQuickLookup(
    HERO_MEDIA.featuredCertificateId || featuredProduct.certificateId,
  );
  void featuredCertificate;

  return (
    <section className="dark relative flex min-h-[460px] w-full items-end overflow-hidden bg-bg text-ink sm:min-h-[540px]">
      <img
        src={HERO_MEDIA.image}
        alt={t.hero.imageAlt}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-bg/95 via-bg/65 to-bg/35"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-end gap-6 px-4 pb-10 pt-20 sm:px-6 sm:pb-12 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Editorial Hero Headline */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col gap-4 lg:col-span-7"
        >
          <span className="inline-flex self-start items-center gap-1.5 rounded-full bg-verified-soft/95 px-3 py-1 text-xs font-semibold text-on-verified-soft">
            <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">{t.hero.badgeShort}</span>
            <span className="hidden sm:inline">{t.hero.badge}</span>
          </span>

          <h1 className="font-display text-[32px] font-semibold leading-[38px] tracking-[-0.5px] text-balance text-ink sm:text-[42px] sm:leading-[48px] md:text-[48px] md:leading-[54px] md:tracking-[-0.75px]">
            {t.hero.title}
          </h1>

          <p className="max-w-xl text-sm leading-[22px] text-pretty text-ink/90 sm:text-base sm:leading-[26px]">
            <span className="sm:hidden">{t.hero.descriptionShort}</span>
            <span className="hidden sm:inline">{t.hero.description}</span>
          </p>

          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <Button
              asChild
              className="h-11 rounded-[var(--radius-sm)] px-6"
            >
              <Link to="/catalog">
                <span>{t.hero.ctaBrowse} →</span>
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-11 rounded-[var(--radius-sm)] bg-surface/90 px-5 text-ink hover:bg-surface"
            >
              <Link to="/verify">
                <ScanLine className="h-[18px] w-[18px]" aria-hidden="true" />
                <span>{t.hero.ctaScan}</span>
              </Link>
            </Button>
          </div>
        </motion.div>

        {/* Right Minimal Instant Passport Lookup Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.34, delay: 0.06, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-5"
        >
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-2.5 rounded-[var(--radius-md)] border border-border bg-surface/95 p-5 text-ink backdrop-blur-md"
          >
            <label
              htmlFor="hero-lookup-code"
              className="text-xs font-semibold text-ink-muted"
            >
              {t.hero.lookupLabel}
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="hero-lookup-code"
                type="text"
                value={code}
                onChange={(e) => handleChange(e.target.value)}
                placeholder={t.hero.lookupPlaceholder}
                aria-invalid={hasError}
                className="h-10 min-w-0 flex-1 rounded-[var(--radius-sm)] border border-border bg-bg px-3.5 font-mono text-[13px] font-medium text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button
                type="submit"
                className="h-10 shrink-0 rounded-[var(--radius-sm)] bg-verified px-5 text-on-verified hover:opacity-90"
              >
                {t.hero.lookupButton}
              </Button>
            </div>
            {hasError && (
              <p className="text-xs font-medium text-danger" role="alert">
                {t.hero.lookupInvalid}
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
