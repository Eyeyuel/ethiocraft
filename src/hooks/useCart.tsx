import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { getProductById } from '@/lib/catalog';
import {
  createDemoOrderReference,
  type DemoOrderConfirmation,
} from '@/lib/orderSchema';
import type { CartItem } from '@/types/manifest';

const CART_STORAGE_KEY = 'ethiocraft-cart';
const ORDER_STORAGE_KEY = 'ethiocraft-last-order';

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotalUsd: number;
  isDrawerOpen: boolean;
  isInquiryOpen: boolean;
  lastOrder: DemoOrderConfirmation | null;
  addItem: (productId: string, quantity?: number) => boolean;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  openInquiry: () => void;
  closeInquiry: () => void;
  submitDemoOrder: (customerName: string) => DemoOrderConfirmation;
  clearLastOrder: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartItem =>
        typeof entry === 'object' &&
        entry !== null &&
        typeof (entry as CartItem).productId === 'string' &&
        typeof (entry as CartItem).quantity === 'number' &&
        (entry as CartItem).quantity > 0 &&
        Boolean(getProductById((entry as CartItem).productId)),
    );
  } catch {
    return [];
  }
}

function loadLastOrder(): DemoOrderConfirmation | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(ORDER_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as DemoOrderConfirmation;
  } catch {
    return null;
  }
}

export interface CartProviderProps {
  readonly children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [lastOrder, setLastOrder] = useState<DemoOrderConfirmation | null>(loadLastOrder);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage write errors
    }
  }, [items]);

  useEffect(() => {
    try {
      if (lastOrder) {
        localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(lastOrder));
      } else {
        localStorage.removeItem(ORDER_STORAGE_KEY);
      }
    } catch {
      // Ignore storage write errors
    }
  }, [lastOrder]);

  const addItem = useCallback((productId: string, quantity = 1): boolean => {
    const product = getProductById(productId);
    if (!product || !product.inStock) {
      return false;
    }
    const safeQty = Math.max(1, Math.min(20, Math.floor(quantity)));
    setLastOrder(null);
    setItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.min(20, item.quantity + safeQty) }
            : item,
        );
      }
      return [...prev, { productId, quantity: safeQty }];
    });
    return true;
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    setItems((prev) =>
      quantity <= 0
        ? prev.filter((item) => item.productId !== productId)
        : prev.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(20, Math.floor(quantity)) }
              : item,
          ),
    );
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);
  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const openInquiry = useCallback(() => {
    setIsDrawerOpen(false);
    setIsInquiryOpen(true);
  }, []);
  const closeInquiry = useCallback(() => setIsInquiryOpen(false), []);
  const clearLastOrder = useCallback(() => setLastOrder(null), []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );

  const subtotalUsd = useMemo(
    () =>
      items.reduce((sum, item) => {
        const product = getProductById(item.productId);
        return sum + (product ? product.priceUsd * item.quantity : 0);
      }, 0),
    [items],
  );

  const submitDemoOrder = useCallback(
    (customerName: string): DemoOrderConfirmation => {
      const confirmation: DemoOrderConfirmation = {
        referenceId: createDemoOrderReference(),
        submittedAt: new Date().toISOString(),
        itemCount: totalCount,
        subtotalUsd,
        customerName: customerName.trim(),
      };
      setLastOrder(confirmation);
      setItems([]);
      return confirmation;
    },
    [subtotalUsd, totalCount],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalCount,
      subtotalUsd,
      isDrawerOpen,
      isInquiryOpen,
      lastOrder,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
      openInquiry,
      closeInquiry,
      submitDemoOrder,
      clearLastOrder,
    }),
    [
      items,
      totalCount,
      subtotalUsd,
      isDrawerOpen,
      isInquiryOpen,
      lastOrder,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      openDrawer,
      closeDrawer,
      openInquiry,
      closeInquiry,
      submitDemoOrder,
      clearLastOrder,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
