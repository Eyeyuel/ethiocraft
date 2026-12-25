import { MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { SPOTLIGHT_COOPERATIVE_SLUGS } from '@/data/landing';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';
import type { SellerProfile } from '@/types/demo';

export interface CooperativesSpotlightSectionProps {
  readonly sellers: readonly SellerProfile[];
  readonly className?: string;
}

export function CooperativesSpotlightSection({
  sellers,
  className,
}: CooperativesSpotlightSectionProps) {
  const { lang, t } = useLanguage();

  const featured =
    sellers.find((s) => s.slug === SPOTLIGHT_COOPERATIVE_SLUGS.featured) ??
    sellers[0];

  const secondary = SPOTLIGHT_COOPERATIVE_SLUGS.secondary
    .map((slug) => sellers.find((s) => s.slug === slug))
    .filter((item): item is SellerProfile => Boolean(item));

  if (!featured) return null;

  const featuredName =
    lang === 'am' && featured.shopNameAm
      ? featured.shopNameAm
      : featured.shopName;
  const featuredRegion =
    lang === 'am' && featured.regionAm ? featured.regionAm : featured.region;
  const featuredStory =
    lang === 'am' && featured.storyAm ? featured.storyAm : featured.story;

  return (
    <section
      id="cooperatives"
      aria-labelledby="cooperatives-heading"
      className={cn(
        'mx-auto w-full max-w-[1440px] border-t border-border px-4 py-12 sm:px-6 sm:py-16 lg:px-8',
        className,
      )}
    >
      <div className="mb-6 flex flex-col gap-1 sm:mb-8">
        <h2
          id="cooperatives-heading"
          className="font-display text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink sm:text-[36px] sm:leading-[42px] sm:tracking-[-0.5px]"
        >
          {t.cooperatives.title}
        </h2>
        <p className="text-sm leading-[22px] text-ink-muted sm:text-base sm:leading-[26px]">
          {t.cooperatives.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        {/* Left 6 cols: Featured Cooperative */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.38, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface lg:col-span-6"
        >
          <div className="aspect-[16/9] overflow-hidden bg-surface-muted">
            <img
              src={featured.bannerImage}
              alt={featuredName}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col justify-between gap-4 p-6 sm:p-8">
            <div className="flex flex-col gap-2.5">
              <span className="inline-flex self-start items-center gap-1 rounded-full bg-surface-muted px-3 py-1 text-xs font-semibold text-ink">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                <span>{featuredRegion}</span>
              </span>
              <h3 className="font-display text-2xl font-semibold leading-[30px] text-ink">
                {featuredName}
              </h3>
              <p className="text-sm leading-[22px] text-ink-muted">
                {featuredStory}
              </p>
            </div>
            <Link
              to={`/sellers/${featured.slug}`}
              className="inline-flex self-start items-center gap-1 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>{t.cooperatives.visitStorefront} →</span>
            </Link>
          </div>
        </motion.article>

        {/* Right 6 cols: 3 Hairline Cooperative Rows */}
        <div className="flex flex-col justify-between divide-y divide-border border-y border-border lg:col-span-6">
          {secondary.map((seller, index) => {
            const name =
              lang === 'am' && seller.shopNameAm
                ? seller.shopNameAm
                : seller.shopName;
            const region =
              lang === 'am' && seller.regionAm ? seller.regionAm : seller.region;
            const story =
              lang === 'am' && seller.storyAm ? seller.storyAm : seller.story;
            return (
              <motion.article
                key={seller.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.34,
                  delay: index * 0.06,
                  ease: [0.2, 0, 0, 1],
                }}
                className="flex flex-1 items-center justify-between gap-4 py-6"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <img
                    src={seller.bannerImage}
                    alt={name}
                    loading="lazy"
                    className="h-16 w-16 shrink-0 rounded-[var(--radius-md)] border border-border object-cover sm:h-20 sm:w-20"
                  />
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-lg font-semibold leading-6 text-ink sm:text-xl">
                      {name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-primary">
                      {region}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-[18px] text-ink-muted sm:text-sm sm:leading-5">
                      {story}
                    </p>
                  </div>
                </div>
                <Link
                  to={`/sellers/${seller.slug}`}
                  className="shrink-0 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {t.cooperatives.visitShort} →
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
