import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { getStoredOrders, writeJson } from '@/lib/demoStore';
import {
  DEMO_STORAGE_KEYS,
  type DemoOrder,
  type DemoOrderItem,
} from '@/types/demo';

export interface CreateOrderInput {
  readonly referenceId: string;
  readonly buyerUserId?: string;
  readonly customerName: string;
  readonly customerEmail: string;
  readonly cityRegion: string;
  readonly note?: string;
  readonly items: readonly DemoOrderItem[];
  readonly subtotalUsd: number;
}

interface OrdersContextValue {
  orders: readonly DemoOrder[];
  createOrder: (input: CreateOrderInput) => DemoOrder;
  markShippedWithTag: (referenceId: string) => void;
  markVerifiedReceived: (referenceId: string) => void;
  getOrdersForSeller: (sellerSlug: string) => readonly DemoOrder[];
  getOrdersForBuyer: (buyerUserId?: string) => readonly DemoOrder[];
  refreshFromStorage: () => void;
}

const OrdersContext = createContext<OrdersContextValue | null>(null);

export interface OrdersProviderProps {
  readonly children: ReactNode;
}

export function OrdersProvider({ children }: OrdersProviderProps) {
  const [orders, setOrders] = useState<DemoOrder[]>(getStoredOrders);

  const persist = useCallback((next: DemoOrder[]) => {
    setOrders(next);
    writeJson(DEMO_STORAGE_KEYS.orders, next);
  }, []);

  const refreshFromStorage = useCallback(() => {
    setOrders(getStoredOrders());
  }, []);

  const createOrder = useCallback(
    (input: CreateOrderInput): DemoOrder => {
      const order: DemoOrder = {
        ...input,
        status: 'ordered',
        createdAt: new Date().toISOString(),
      };
      const next = [order, ...orders];
      persist(next);
      return order;
    },
    [orders, persist],
  );

  const markShippedWithTag = useCallback(
    (referenceId: string) => {
      const now = new Date().toISOString();
      const next = orders.map((order) =>
        order.referenceId === referenceId
          ? { ...order, status: 'shipped_with_tag' as const, shippedAt: now }
          : order,
      );
      persist(next);
    },
    [orders, persist],
  );

  const markVerifiedReceived = useCallback(
    (referenceId: string) => {
      const now = new Date().toISOString();
      const next = orders.map((order) =>
        order.referenceId === referenceId
          ? { ...order, status: 'verified_received' as const, verifiedAt: now }
          : order,
      );
      persist(next);
    },
    [orders, persist],
  );

  const getOrdersForSeller = useCallback(
    (sellerSlug: string): readonly DemoOrder[] =>
      orders.filter((order) =>
        order.items.some((item) => item.sellerSlug === sellerSlug),
      ),
    [orders],
  );

  const getOrdersForBuyer = useCallback(
    (buyerUserId?: string): readonly DemoOrder[] => {
      if (!buyerUserId) return [];
      return orders.filter((order) => order.buyerUserId === buyerUserId);
    },
    [orders],
  );

  const value = useMemo<OrdersContextValue>(
    () => ({
      orders,
      createOrder,
      markShippedWithTag,
      markVerifiedReceived,
      getOrdersForSeller,
      getOrdersForBuyer,
      refreshFromStorage,
    }),
    [
      orders,
      createOrder,
      markShippedWithTag,
      markVerifiedReceived,
      getOrdersForSeller,
      getOrdersForBuyer,
      refreshFromStorage,
    ],
  );

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useOrders() {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrdersProvider');
  }
  return context;
}
