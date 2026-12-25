import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { CRAFT_DISCIPLINES } from '@/data/landing';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';

export interface CraftCategoriesSectionProps {
  readonly className?: string;
}

export function CraftCategoriesSection({
  className,
}: CraftCategoriesSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="disciplines"
      aria-labelledby="disciplines-heading"
      className={cn(
        'mx-auto w-full max-w-[1440px] border-t border-border px-4 py-12 sm:px-6 sm:py-16 lg:px-8',
        className,
      )}
    >
      <div className="mb-6 flex flex-col gap-1 sm:mb-8">
        <h2
          id="disciplines-heading"
          className="font-display text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink sm:text-[36px] sm:leading-[42px] sm:tracking-[-0.5px]"
        >
          {t.disciplines.title}
        </h2>
        <p className="text-sm leading-[22px] text-ink-muted sm:text-base sm:leading-[26px]">
          {t.disciplines.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {CRAFT_DISCIPLINES.map((discipline, index) => {
          const label = t.disciplines.names[discipline.key];
          return (
            <motion.div
              key={discipline.key}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.34,
                delay: index * 0.045,
                ease: [0.2, 0, 0, 1],
              }}
            >
              <Link
                to={`/catalog?category=${encodeURIComponent(discipline.category)}`}
                className="group block rounded-[var(--radius-md)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <article className="flex flex-col gap-2.5">
                  <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] border border-border bg-surface-muted transition-colors duration-200 group-hover:border-primary/50">
                    <img
                      src={discipline.image}
                      alt={label}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <h3 className="font-display text-base font-semibold text-ink transition-colors group-hover:text-primary">
                      {label}
                    </h3>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </div>
                </article>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
