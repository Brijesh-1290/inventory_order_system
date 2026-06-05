import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import * as customersApi from "../rest/customersApi";
import * as ordersApi from "../rest/ordersApi";
import * as productsApi from "../rest/productsApi";
import { getErrorMessage } from "../rest/client";
import type { Customer, Order, OrderLineInput, Product } from "../utils/types";

interface AppState {
  products: Product[];
  customers: Customer[];
  orders: Order[];
  loading: boolean;
  error: string | null;
  refreshAll: () => Promise<void>;
  addProduct: (payload: Omit<Product, "id">) => Promise<void>;
  removeProduct: (id: number) => Promise<void>;
  addCustomer: (payload: Omit<Customer, "id">) => Promise<void>;
  removeCustomer: (id: number) => Promise<void>;
  placeOrder: (customerId: number, items: OrderLineInput[]) => Promise<void>;
  clearError: () => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [p, c, o] = await Promise.all([
        productsApi.fetchProducts(),
        customersApi.fetchCustomers(),
        ordersApi.fetchOrders(),
      ]);
      setProducts(p);
      setCustomers(c);
      setOrders(o);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshAll();
  }, [refreshAll]);

  const addProduct = async (payload: Omit<Product, "id">) => {
    try {
      const created = await productsApi.createProduct(payload);
      setProducts((prev) => [...prev, created]);
    } catch (err) {
      setError(getErrorMessage(err));
      throw err;
    }
  };

  const removeProduct = async (id: number) => {
    await productsApi.deleteProduct(id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const addCustomer = async (payload: Omit<Customer, "id">) => {
    try {
      const created = await customersApi.createCustomer(payload);
      setCustomers((prev) => [...prev, created]);
    } catch (err) {
      setError(getErrorMessage(err));
      throw err;
    }
  };

  const removeCustomer = async (id: number) => {
    await customersApi.deleteCustomer(id);
    setCustomers((prev) => prev.filter((c) => c.id !== id));
  };

  const placeOrder = async (customerId: number, items: OrderLineInput[]) => {
    try {
      const order = await ordersApi.createOrder(customerId, items);
      setOrders((prev) => [order, ...prev]);
      const refreshed = await productsApi.fetchProducts();
      setProducts(refreshed);
    } catch (err) {
      setError(getErrorMessage(err));
      throw err;
    }
  };

  const value = useMemo(
    () => ({
      products,
      customers,
      orders,
      loading,
      error,
      refreshAll,
      addProduct,
      removeProduct,
      addCustomer,
      removeCustomer,
      placeOrder,
      clearError: () => setError(null),
    }),
    [products, customers, orders, loading, error, refreshAll]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
