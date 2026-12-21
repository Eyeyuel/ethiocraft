import { ArrowRight, CheckCircle2, ScanLine, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { HERO_MEDIA } from '@/data/landing';
import { useQuickLookup } from '@/hooks/useQuickLookup';
import { useLanguage } from '@/i18n/LanguageContext';
import type { Certificate, Product } from '@/types/manifest';

export interface HeroSectionProps {
  readonly featuredProduct: Product;
  readonly featuredCertificate: Certificate;
}

function formatShortDigest(sha256: string): string {
  if (!sha256 || sha256.startsWith('REPLACE_')) return 'pending';
  return `${sha256.slice(0, 4)}...${sha256.slice(-4)}`;
}

export function HeroSection({
  featuredProduct,
  featuredCertificate,
}: HeroSectionProps) {
  const { lang, t } = useLanguage();
  const { code, hasError, handleChange, handleSubmit } = useQuickLookup(
    HERO_MEDIA.featuredCertificateId,
  );

  const artisanLabel =
    lang === 'am' && featuredProduct.artisanGroupAm
      ? featuredProduct.artisanGroupAm
      : featuredProduct.artisanGroup;
  const originLabel =
    lang === 'am' && featuredProduct.originRegionAm
      ? featuredProduct.originRegionAm
      : featuredProduct.originRegion;

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-12">
      <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Editorial Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col gap-4 sm:gap-6 lg:col-span-6"
        >
          <div className="inline-flex">
            <Badge variant="verified" role="status">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="sm:hidden">{t.hero.badgeShort}</span>
              <span className="hidden sm:inline">{t.hero.badge}</span>
            </Badge>
          </div>

          <h1 className="font-display text-[32px] font-semibold leading-[38px] tracking-[-0.5px] text-balance text-ink md:text-[48px] md:leading-[54px] md:tracking-[-0.75px]">
            {t.hero.title}
          </h1>

          <p className="max-w-prose text-sm leading-[22px] text-pretty text-ink-muted sm:text-base sm:leading-[26px]">
            <span className="sm:hidden">{t.hero.descriptionShort}</span>
            <span className="hidden sm:inline">{t.hero.description}</span>
          </p>

          <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Button asChild className="w-full sm:w-auto">
              <Link to="/verify">
                <ScanLine className="h-[18px] w-[18px]" aria-hidden="true" />
                <span>{t.hero.ctaScan}</span>
              </Link>
            </Button>

            <Button asChild variant="secondary" className="w-full sm:w-auto">
              <Link to="/catalog">
                <span>{t.hero.ctaBrowse}</span>
              </Link>
            </Button>
          </div>

          {/* Desktop Quick Lookup anchored in left column */}
          <div className="hidden border-t border-border pt-4 lg:block">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-end"
            >
              <label className="flex flex-1 flex-col gap-1">
                <span className="text-xs font-semibold text-ink-muted">
                  {t.hero.lookupLabel}
                </span>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => handleChange(e.target.value)}
                  placeholder={t.hero.lookupPlaceholder}
                  aria-invalid={hasError}
                  className="w-full rounded-[var(--radius-sm)] border border-border bg-surface px-4 py-2 font-mono text-[13px] font-medium leading-5 text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </label>
              <Button type="submit" variant="ink" className="h-10 px-6">
                <span>{t.hero.lookupButton}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </form>
            {hasError && (
              <p className="mt-1 text-xs font-medium text-danger" role="alert">
                {t.hero.lookupInvalid}
              </p>
            )}
          </div>
        </motion.div>

        {/* Visual Right Column: Loom + Passport Preview */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.34, delay: 0.06, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col gap-4 lg:col-span-6"
        >
          <div className="overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface">
            <img
              src={HERO_MEDIA.image}
              alt={t.hero.imageAlt}
              className="aspect-[16/9] w-full object-cover sm:aspect-[4/3]"
            />
            <div className="flex items-center justify-between gap-3 border-t border-border bg-surface p-4 sm:gap-4">
              <div className="flex min-w-0 flex-col gap-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-medium text-ink tabular-nums sm:text-[13px]">
                    {featuredProduct.certificateId}
                  </span>
                  <Badge variant="verifiedCompact" className="hidden sm:inline-flex">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.hero.verifiedBadge}</span>
                  </Badge>
                </div>
                <p className="truncate text-sm text-ink-muted">
                  {artisanLabel} • {originLabel}
                </p>
              </div>

              <Badge variant="verifiedCompact" className="shrink-0 sm:hidden">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.hero.verifiedBadge}</span>
              </Badge>

              <div className="hidden shrink-0 flex-col items-end sm:flex">
                <span className="text-xs font-semibold text-ink-muted">
                  {t.hero.digestLabel}
                </span>
                <span className="font-mono text-xs font-medium text-ink tabular-nums">
                  {formatShortDigest(featuredCertificate.payloadSha256)}
                </span>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet Quick Lookup Card */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-2 rounded-[var(--radius-lg)] border border-border bg-surface p-4 lg:hidden"
          >
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-ink-muted">
                {t.hero.lookupLabel}
              </span>
              <input
                type="text"
                value={code}
                onChange={(e) => handleChange(e.target.value)}
                placeholder={t.hero.lookupPlaceholder}
                aria-invalid={hasError}
                className="w-full rounded-[var(--radius-sm)] border border-border bg-bg px-4 py-2 font-mono text-[13px] font-medium text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </label>
            {hasError && (
              <p className="text-xs font-medium text-danger" role="alert">
                {t.hero.lookupInvalid}
              </p>
            )}
            <Button type="submit" variant="ink" size="full">
              <span>{t.hero.lookupButton}</span>
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
