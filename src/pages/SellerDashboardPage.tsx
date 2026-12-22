import { Store } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import {
  OrderQrTagModal,
  type QrTagTarget,
} from '@/components/seller/OrderQrTagModal';
import { ProductFormModal } from '@/components/seller/ProductFormModal';
import { SellerOrdersTab } from '@/components/seller/SellerOrdersTab';
import { SellerOverviewTab } from '@/components/seller/SellerOverviewTab';
import { SellerProductsTab } from '@/components/seller/SellerProductsTab';
import { SellerProfileTab } from '@/components/seller/SellerProfileTab';
import {
  SellerSidebar,
  type SellerTabKey,
} from '@/components/seller/SellerSidebar';
import { Button } from '@/components/ui/Button';
import { Dialog, DialogContent } from '@/components/ui/Dialog';
import { EmptyState } from '@/components/ui/EmptyState';
import { STATIC_PRODUCT_SELLER_MAP } from '@/data/sellers';
import { useAuth } from '@/hooks/useAuth';
import { useOrders } from '@/hooks/useOrders';
import {
  useSellerStore,
  type SaveProductInput,
} from '@/hooks/useSellerStore';
import { useLanguage } from '@/i18n/LanguageContext';
import { getProductById, getProductsBySeller, localizeProduct } from '@/lib/catalog';
import type { StoredProduct } from '@/lib/demoStore';
import type { DemoOrder, DemoOrderItem } from '@/types/demo';

export interface SellerDashboardPageProps {
  readonly className?: string;
}

const VALID_TABS: readonly SellerTabKey[] = [
  'overview',
  'products',
  'orders',
  'profile',
];
const STATIC_PRODUCT_IDS = new Set(Object.keys(STATIC_PRODUCT_SELLER_MAP));

function parseTab(raw: string | null): SellerTabKey {
  return VALID_TABS.includes(raw as SellerTabKey)
    ? (raw as SellerTabKey)
    : 'overview';
}

export function SellerDashboardPage({ className }: SellerDashboardPageProps) {
  const { currentUser } = useAuth();
  const {
    sellers,
    version,
    saveProduct,
    toggleStock,
    deleteCustomProduct,
    updateSellerProfile,
  } = useSellerStore();
  const { orders, getOrdersForSeller, markShippedWithTag } = useOrders();
  const { lang, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTab = parseTab(searchParams.get('tab'));
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<StoredProduct | null>(
    null,
  );
  const [deletingProduct, setDeletingProduct] = useState<StoredProduct | null>(
    null,
  );
  const [tagTarget, setTagTarget] = useState<QrTagTarget | null>(null);

  const seller = useMemo(() => {
    void version;
    if (!currentUser?.sellerSlug) return undefined;
    return sellers.find((s) => s.slug === currentUser.sellerSlug);
  }, [currentUser, sellers, version]);

  const products = useMemo(() => {
    void version;
    return seller ? getProductsBySeller(seller.slug) : [];
  }, [seller, version]);

  const sellerOrders = useMemo(() => {
    void orders;
    return seller ? getOrdersForSeller(seller.slug) : [];
  }, [seller, orders, getOrdersForSeller]);

  const setActiveTab = (tab: SellerTabKey) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (tab === 'overview') next.delete('tab');
        else next.set('tab', tab);
        return next;
      },
      { replace: true },
    );
  };

  if (!seller) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <EmptyState
          icon={<Store className="h-6 w-6" aria-hidden="true" />}
          title={t.storefront.notFoundTitle}
          description={t.storefront.notFoundBody}
          actions={
            <Button asChild>
              <Link to="/catalog">{t.nav.catalog}</Link>
            </Button>
          }
        />
      </div>
    );
  }

  const pendingOrdersCount = sellerOrders.filter(
    (o) => o.status === 'ordered',
  ).length;
  const shopName =
    lang === 'am' && seller.shopNameAm ? seller.shopNameAm : seller.shopName;

  const openAddProduct = () => {
    setEditingProduct(null);
    setProductModalOpen(true);
  };

  const openEditProduct = (product: StoredProduct) => {
    setEditingProduct(product);
    setProductModalOpen(true);
  };

  const handleSaveProduct = async (input: SaveProductInput) => {
    await saveProduct(input);
    setProductModalOpen(false);
    setEditingProduct(null);
  };

  const handleToggleStock = (productId: string) => {
    toggleStock(productId);
    toast.success(t.seller.stockUpdatedToast);
  };

  const handleConfirmDelete = () => {
    if (!deletingProduct) return;
    deleteCustomProduct(deletingProduct.id);
    setDeletingProduct(null);
    toast.success(t.seller.deletedToast);
  };

  const handleOpenProductTag = (product: StoredProduct) => {
    setTagTarget({
      shopName,
      productTitle: localizeProduct(product, lang).title,
      productImage: product.images[0],
      productId: product.id,
      certificateId: product.certificateId,
    });
  };

  const handleOpenOrderTag = (order: DemoOrder, item: DemoOrderItem) => {
    const product = getProductById(item.productId);
    setTagTarget({
      shopName,
      productTitle: product ? localizeProduct(product, lang).title : item.title,
      productImage: product?.images[0] ?? '/images/craft_shemma_shawl.jpg',
      productId: item.productId,
      certificateId: item.certificateId,
      orderReferenceId: order.referenceId,
    });
  };

  const handleMarkShipped = (referenceId: string) => {
    markShippedWithTag(referenceId);
    toast.success(t.seller.markedShippedToast);
  };

  return (
    <div className={className}>
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12 lg:gap-8">
        <SellerSidebar
          seller={seller}
          activeTab={activeTab}
          pendingOrdersCount={pendingOrdersCount}
          onTabChange={setActiveTab}
        />

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
          className="lg:col-span-9"
        >
          {activeTab === 'overview' && (
            <SellerOverviewTab
              seller={seller}
              products={products}
              orders={sellerOrders}
              onAddProduct={openAddProduct}
              onOpenOrders={() => setActiveTab('orders')}
            />
          )}

          {activeTab === 'products' && (
            <SellerProductsTab
              products={products}
              staticProductIds={STATIC_PRODUCT_IDS}
              onAddProduct={openAddProduct}
              onEditProduct={openEditProduct}
              onToggleStock={handleToggleStock}
              onDeleteProduct={setDeletingProduct}
              onViewQrTag={handleOpenProductTag}
            />
          )}

          {activeTab === 'orders' && (
            <SellerOrdersTab
              seller={seller}
              orders={sellerOrders}
              onMarkShipped={handleMarkShipped}
              onOpenTagModal={handleOpenOrderTag}
            />
          )}

          {activeTab === 'profile' && (
            <SellerProfileTab
              key={`${seller.slug}-${version}`}
              seller={seller}
              onSave={(patch) => updateSellerProfile(seller.slug, patch)}
            />
          )}
        </motion.div>
      </div>

      {/* Add / Edit Product Modal */}
      <ProductFormModal
        open={productModalOpen}
        onOpenChange={(open) => {
          setProductModalOpen(open);
          if (!open) setEditingProduct(null);
        }}
        seller={seller}
        editingProduct={editingProduct}
        onSave={handleSaveProduct}
      />

      {/* Order / Product Printable QR Shipping Tag Modal */}
      <OrderQrTagModal
        target={tagTarget}
        onOpenChange={(open) => {
          if (!open) setTagTarget(null);
        }}
      />

      {/* Delete Custom Product Confirmation */}
      <Dialog
        open={Boolean(deletingProduct)}
        onOpenChange={(open) => {
          if (!open) setDeletingProduct(null);
        }}
      >
        <DialogContent
          title={t.seller.deleteConfirmTitle}
          description={t.seller.deleteConfirmBody}
          closeAriaLabel={t.seller.deleteConfirmCancel}
          className="max-w-md"
        >
          <div className="flex flex-col gap-4 p-6">
            {deletingProduct && (
              <p className="rounded-[var(--radius-sm)] border border-border bg-surface-muted px-3 py-2 font-mono text-xs font-medium text-ink">
                {deletingProduct.id} • {deletingProduct.title}
              </p>
            )}
            <div className="flex justify-end gap-2">
              <Button
                variant="secondary"
                onClick={() => setDeletingProduct(null)}
              >
                {t.seller.deleteConfirmCancel}
              </Button>
              <Button
                onClick={handleConfirmDelete}
                className="bg-danger text-on-danger hover:opacity-90"
              >
                {t.seller.deleteConfirmButton}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
