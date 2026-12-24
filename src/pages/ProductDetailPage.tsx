import { PackageX, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { useCallback } from 'react';
import { Link, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { ProductCard } from '@/components/ProductCard';
import { ProductDetailsTabs } from '@/components/product/ProductDetailsTabs';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductPurchasePanel } from '@/components/product/ProductPurchasePanel';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { useCart } from '@/hooks/useCart';
import { useSellerStore } from '@/hooks/useSellerStore';
import { useLanguage } from '@/i18n/LanguageContext';
import {
  getCertificateById,
  getProductBySlug,
  getRelatedProducts,
  localizeProduct,
} from '@/lib/catalog';
import type { Product } from '@/types/manifest';

export interface ProductDetailPageProps {
  readonly className?: string;
}

export function ProductDetailPage({ className }: ProductDetailPageProps) {
  const { slug } = useParams();
  const { lang, t } = useLanguage();
  const { addItem } = useCart();
  const { version } = useSellerStore();
  void version;

  const product = slug ? getProductBySlug(slug) : undefined;

  const handleAddToBag = useCallback(
    (item: Product, quantity = 1) => {
      const added = addItem(item.id, quantity);
      if (!added) return;
      const copy = localizeProduct(item, lang);
      toast.success(t.featured.addedToast, {
        description: `${copy.title} × ${quantity} • ${item.certificateId}`,
      });
    },
    [addItem, lang, t.featured.addedToast],
  );

  if (!product) {
    return (
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-8">
        <EmptyState
          icon={<PackageX className="h-6 w-6" aria-hidden="true" />}
          title={t.product.notFoundTitle}
          description={t.product.notFoundBody}
          actions={
            <>
              <Button asChild>
                <Link to="/catalog">{t.product.backToCatalog}</Link>
              </Button>
              <Button asChild variant="secondary">
                <Link to="/verify">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{t.product.verifyCodeCta}</span>
                </Link>
              </Button>
            </>
          }
        />
      </div>
    );
  }

  const copy = localizeProduct(product, lang);
  const certificate = getCertificateById(product.certificateId);
  const related = getRelatedProducts(product, 4);

  return (
    <div className={className}>
      <div className="mx-auto w-full max-w-[1440px] space-y-10 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-semibold text-ink-muted"
        >
          <Link to="/catalog" className="hover:text-primary">
            {t.product.breadcrumbCatalog}
          </Link>
          <span aria-hidden="true">/</span>
          <Link
            to={`/catalog?category=${encodeURIComponent(product.category)}`}
            className="hover:text-primary"
          >
            {copy.category}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink">{copy.title}</span>
        </nav>

        {/* Wide Asymmetric Split */}
        <motion.section
          key={product.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
          className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="flex flex-col gap-8 lg:col-span-7">
            <ProductGallery images={product.images} alt={copy.title} />
            <ProductDetailsTabs product={product} certificate={certificate} />
          </div>
          <div className="lg:col-span-5">
            <ProductPurchasePanel
              product={product}
              certificate={certificate}
              onAddToBag={handleAddToBag}
            />
          </div>
        </motion.section>

        {/* Related Crafts */}
        <section className="border-t border-border pt-10">
          <div className="mb-6 flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold leading-[30px] text-ink sm:text-[30px]">
              {t.product.relatedTitle}
            </h2>
            <Link
              to="/catalog"
              className="text-xs font-semibold text-primary hover:underline sm:text-sm"
            >
              {t.product.relatedLink} →
            </Link>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onAddToBag={(p) => handleAddToBag(p, 1)}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
