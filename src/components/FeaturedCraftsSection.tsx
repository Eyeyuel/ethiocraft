import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ProductCard } from '@/components/ProductCard';
import { useLanguage } from '@/i18n/LanguageContext';
import type { Product } from '@/types/manifest';

export interface FeaturedCraftsSectionProps {
  readonly products: readonly Product[];
  readonly onAddToBag: (product: Product) => void;
}

export function FeaturedCraftsSection({
  products,
  onAddToBag,
}: FeaturedCraftsSectionProps) {
  const { t } = useLanguage();

  return (
    <section
      id="featured-crafts"
      className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
    >
      <div className="mb-6 flex items-end justify-between gap-4 border-b border-border pb-4 sm:mb-8">
        <div>
          <h2 className="font-display text-[26px] font-semibold leading-8 tracking-[-0.25px] text-ink sm:text-[36px] sm:leading-[42px] sm:tracking-[-0.5px]">
            {t.featured.title}
          </h2>
          <p className="mt-1 hidden text-sm leading-[22px] text-ink-muted sm:block">
            {t.featured.subtitle}
          </p>
        </div>

        <Link
          to="/catalog"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-primary hover:underline sm:text-sm"
        >
          <span className="sm:hidden">{t.featured.viewAllShort} →</span>
          <span className="hidden sm:inline">{t.featured.exploreAll} →</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.38,
              delay: index * 0.06,
              ease: [0.2, 0, 0, 1],
            }}
            className="h-full"
          >
            <ProductCard product={product} onAddToBag={onAddToBag} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
