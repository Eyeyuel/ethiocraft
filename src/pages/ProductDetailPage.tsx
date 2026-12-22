import { ArrowRight, ChevronRight, PackageX, ShieldCheck } from 'lucide-react';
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
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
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
  const related = getRelatedProducts(product, 3);

  return (
    <div className={className}>
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:space-y-12 sm:px-6 sm:py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted">
          <Link to="/" className="hover:text-primary">
            {t.product.breadcrumbHome}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link to="/catalog" className="hover:text-primary">
            {t.product.breadcrumbCatalog}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link
            to={`/catalog?category=${encodeURIComponent(product.category)}`}
            className="hover:text-primary"
          >
            {copy.category}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-medium text-ink">{copy.title}</span>
        </nav>

        {/* Two-column product hero */}
        <motion.section
          key={product.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
          className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10"
        >
          <div className="lg:col-span-6">
            <ProductGallery images={product.images} alt={copy.title} />
          </div>
          <div className="lg:col-span-6">
            <ProductPurchasePanel
              product={product}
              certificate={certificate}
              onAddToBag={handleAddToBag}
            />
          </div>
        </motion.section>

        {/* Story & Specs Tabs */}
        <ProductDetailsTabs product={product} certificate={certificate} />

        {/* Related Crafts */}
        <section>
          <div className="mb-4 flex items-end justify-between gap-4 sm:mb-6">
            <h2 className="font-display text-[24px] font-semibold leading-[30px] text-ink sm:text-[30px]">
              {t.product.relatedTitle}
            </h2>
            <Link
              to="/catalog"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline sm:text-sm"
            >
              <span>{t.product.relatedLink}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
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
