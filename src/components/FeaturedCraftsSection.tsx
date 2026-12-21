import { ArrowRight } from 'lucide-react';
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
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12"
    >
      <div className="mb-4 flex items-end justify-between gap-4 sm:mb-8">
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
          <span className="sm:hidden">{t.featured.viewAllShort}</span>
          <span className="hidden sm:inline">{t.featured.exploreAll}</span>
          <ArrowRight className="hidden h-[18px] w-[18px] sm:block" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.28,
              delay: index * 0.05,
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
