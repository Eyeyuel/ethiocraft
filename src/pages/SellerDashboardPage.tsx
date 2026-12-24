import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import {
  LogOut,
  Moon,
  Plus,
  RotateCcw,
  Search,
  Store,
  Sun,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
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
import { resetAllDemoData, type StoredProduct } from '@/lib/demoStore';
import { useTheme } from '@/theme/ThemeContext';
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

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'EC';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
}

export function SellerDashboardPage({ className }: SellerDashboardPageProps) {
  const { currentUser, logout, refreshFromStorage: refreshAuth } = useAuth();
  const {
    sellers,
    version,
    saveProduct,
    toggleStock,
    deleteCustomProduct,
    updateSellerProfile,
    refreshFromStorage: refreshSellers,
  } = useSellerStore();
  const {
    orders,
    getOrdersForSeller,
    markShippedWithTag,
    refreshFromStorage: refreshOrders,
  } = useOrders();
  const { toggleLang, lang, t } = useLanguage();
  const { resolvedTheme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeTab = parseTab(searchParams.get('tab'));
  const [workspaceQuery, setWorkspaceQuery] = useState('');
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

  const handleResetDemo = () => {
    resetAllDemoData();
    refreshAuth();
    refreshSellers();
    refreshOrders();
    toast.success(t.auth.resetDoneToast);
    navigate('/');
  };

  const handleSignOut = () => {
    logout();
    toast.success(t.auth.signedOutToast);
    navigate('/');
  };

  if (!seller) {
    return (
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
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

  const activeBreadcrumbLabel: Record<SellerTabKey, string> = {
    overview: t.seller.tabOverview,
    products: t.seller.tabProducts,
    orders: t.seller.tabOrders,
    profile: t.seller.tabProfile,
  };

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
    <div className={className ?? 'flex w-full flex-1 flex-col'}>
      <div className="flex w-full flex-1 flex-col lg:flex-row">
        <SellerSidebar
          seller={seller}
          activeTab={activeTab}
          productsCount={products.length}
          pendingOrdersCount={pendingOrdersCount}
          onTabChange={setActiveTab}
          onResetDemo={handleResetDemo}
        />

        {/* Right Full-Bleed Workspace */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Desktop Slim Sticky Workspace Bar */}
          <header className="sticky top-0 z-30 hidden h-14 items-center justify-between gap-4 border-b border-border bg-bg/95 px-6 backdrop-blur-md lg:flex xl:px-8">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-semibold text-ink-muted">
                {t.seller.workspaceLabel}
              </span>
              <span className="text-border" aria-hidden="true">
                /
              </span>
              <h1 className="font-semibold text-ink">
                {activeBreadcrumbLabel[activeTab]}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-3 h-4 w-4 text-ink-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  aria-label={t.seller.searchAria}
                  placeholder={t.seller.workspaceSearchPlaceholder}
                  value={workspaceQuery}
                  onChange={(e) => {
                    setWorkspaceQuery(e.target.value);
                    if (e.target.value.trim() && activeTab !== 'products') {
                      setActiveTab('products');
                    }
                  }}
                  className="h-9 w-60 rounded-[var(--radius-sm)] border border-border bg-surface pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary xl:w-64"
                />
              </div>

              <Button
                size="sm"
                onClick={openAddProduct}
                className="h-9 rounded-[var(--radius-sm)]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{t.seller.addProductShort}</span>
              </Button>

              <button
                type="button"
                onClick={toggleLang}
                aria-label={t.lang.label}
                className="inline-flex h-9 cursor-pointer items-center rounded-[var(--radius-sm)] border border-border bg-surface px-2.5 text-xs font-semibold text-ink transition-colors hover:border-primary"
              >
                {t.lang.toggleDesktop}
              </button>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={t.theme.toggleAria}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[var(--radius-sm)] border border-border bg-surface text-ink transition-colors hover:bg-surface-muted"
              >
                {resolvedTheme === 'dark' ? (
                  <Sun className="h-[18px] w-[18px] text-accent" aria-hidden="true" />
                ) : (
                  <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
                )}
              </button>

              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <button
                    type="button"
                    aria-label={t.nav.accountMenuAria}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-surface-muted text-xs font-semibold text-ink transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {getInitials(currentUser?.fullName ?? shopName)}
                  </button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                  <DropdownMenu.Content
                    align="end"
                    sideOffset={8}
                    className="z-50 min-w-56 rounded-[var(--radius-md)] border border-border bg-surface p-1.5 shadow-lg"
                  >
                    <div className="flex flex-col gap-0.5 px-3 py-2">
                      <span className="truncate text-sm font-semibold text-ink">
                        {currentUser?.fullName}
                      </span>
                      <span className="truncate font-mono text-xs text-ink-muted">
                        {currentUser?.email}
                      </span>
                    </div>
                    <DropdownMenu.Separator className="my-1 h-px bg-border" />
                    <DropdownMenu.Item asChild>
                      <Link
                        to={`/sellers/${seller.slug}`}
                        className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-ink outline-none hover:bg-surface-muted"
                      >
                        <Store className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                        <span>{t.nav.myStorefront}</span>
                      </Link>
                    </DropdownMenu.Item>
                    <DropdownMenu.Item asChild>
                      <Link
                        to="/catalog"
                        className="flex w-full items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-ink outline-none hover:bg-surface-muted"
                      >
                        <span>{t.nav.catalog}</span>
                      </Link>
                    </DropdownMenu.Item>
                    <DropdownMenu.Separator className="my-1 h-px bg-border" />
                    <DropdownMenu.Item
                      onSelect={handleResetDemo}
                      className="flex w-full cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-ink outline-none hover:bg-surface-muted"
                    >
                      <RotateCcw className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                      <span>{t.nav.resetDemoData}</span>
                    </DropdownMenu.Item>
                    <DropdownMenu.Item
                      onSelect={handleSignOut}
                      className="flex w-full cursor-pointer items-center gap-2 rounded-[var(--radius-sm)] px-3 py-2 text-sm font-semibold text-danger outline-none hover:bg-danger-soft"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      <span>{t.nav.signOut}</span>
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>
            </div>
          </header>

          {/* Open Fluid Workspace Canvas */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
            className="flex-1 px-4 py-5 sm:px-6 lg:px-8 lg:py-6"
          >
            {activeTab === 'overview' && (
              <SellerOverviewTab
                products={products}
                orders={sellerOrders}
                onAddProduct={openAddProduct}
                onOpenOrders={() => setActiveTab('orders')}
                onOpenProducts={() => setActiveTab('products')}
                onOpenTagModal={handleOpenOrderTag}
              />
            )}

            {activeTab === 'products' && (
              <SellerProductsTab
                products={products}
                staticProductIds={STATIC_PRODUCT_IDS}
                globalQuery={workspaceQuery}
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
                productsCount={products.length}
                onSave={(patch) => updateSellerProfile(seller.slug, patch)}
              />
            )}
          </motion.div>

          {/* Minimal Mobile Workspace Footer */}
          <footer className="flex items-center justify-between border-t border-border bg-surface px-4 py-3 text-xs text-ink-muted lg:hidden">
            <span>{t.brand.partner}</span>
            <button
              type="button"
              onClick={handleResetDemo}
              className="cursor-pointer font-semibold text-primary hover:underline"
            >
              {t.nav.resetDemoData}
            </button>
          </footer>
        </div>
      </div>

      {/* Add / Edit Product Slide-Over Drawer */}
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

      {/* Printable Cut-Ready QR Shipping Tag Modal */}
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
