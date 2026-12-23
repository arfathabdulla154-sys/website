import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SITE } from '../config/site';
import { DEFAULT_CATEGORIES } from '../data/categories';
import { DEFAULT_PRODUCTS } from '../data/products';
import { trackAddToCart } from '../lib/analytics';
import { deriveAvailability, makeId, slugify } from '../lib/format';
import { readLocal, removeLocal, STORAGE_KEYS, writeLocal } from '../lib/storage';
import {
  AdminSession,
  CartItem,
  Category,
  CategorySlug,
  Enquiry,
  Order,
  OrderStatus,
  Product,
  StoreSettings,
  ToastMessage,
} from '../types';

const DEFAULT_SETTINGS: StoreSettings = {
  codEnabled: SITE.codEnabledDefault,
  freeShippingThreshold: 1999,
  standardShippingFee: 99,
};

interface StoreContextValue {
  products: Product[];
  categories: Category[];
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartOriginalTotal: number;
  cartDiscountTotal: number;
  shippingFee: number;
  cartTotal: number;
  orders: Order[];
  enquiries: Enquiry[];
  settings: StoreSettings;
  adminSession: AdminSession | null;
  toasts: ToastMessage[];
  // Cart
  addToCart: (productId: string, quantity?: number) => void;
  updateCartQty: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  // Orders & Enquiries
  recordOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  recordEnquiry: (enquiry: Enquiry) => void;
  updateEnquiryStatus: (enquiryId: string, status: Enquiry['status']) => void;
  // Admin Product CRUD
  addProduct: (input: Omit<Product, 'id' | 'slug' | 'availability' | 'createdAt'>) => Product;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  resetDemoCatalog: () => void;
  // Category update
  updateCategory: (slug: CategorySlug, patch: Partial<Category>) => void;
  // Settings & Admin Auth
  updateSettings: (patch: Partial<StoreSettings>) => void;
  setAdminSession: (session: AdminSession | null) => void;
  logoutAdmin: () => void;
  // Toasts
  pushToast: (text: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() =>
    readLocal<Product[]>(STORAGE_KEYS.products, DEFAULT_PRODUCTS)
  );
  const [categories, setCategories] = useState<Category[]>(() =>
    readLocal<Category[]>(STORAGE_KEYS.categories, DEFAULT_CATEGORIES)
  );
  const [cart, setCart] = useState<CartItem[]>(() => readLocal<CartItem[]>(STORAGE_KEYS.cart, []));
  const [orders, setOrders] = useState<Order[]>(() => readLocal<Order[]>(STORAGE_KEYS.orders, []));
  const [enquiries, setEnquiries] = useState<Enquiry[]>(() =>
    readLocal<Enquiry[]>(STORAGE_KEYS.enquiries, [])
  );
  const [settings, setSettings] = useState<StoreSettings>(() =>
    readLocal<StoreSettings>(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
  );
  const [adminSession, setAdminSessionState] = useState<AdminSession | null>(() =>
    readLocal<AdminSession | null>(STORAGE_KEYS.adminSession, null)
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => writeLocal(STORAGE_KEYS.products, products), [products]);
  useEffect(() => writeLocal(STORAGE_KEYS.categories, categories), [categories]);
  useEffect(() => writeLocal(STORAGE_KEYS.cart, cart), [cart]);
  useEffect(() => writeLocal(STORAGE_KEYS.orders, orders), [orders]);
  useEffect(() => writeLocal(STORAGE_KEYS.enquiries, enquiries), [enquiries]);
  useEffect(() => writeLocal(STORAGE_KEYS.settings, settings), [settings]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback((text: string, type: ToastMessage['type'] = 'success') => {
    const id = makeId('TST');
    setToasts((prev) => [...prev.slice(-3), { id, type, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const addToCart = useCallback(
    (productId: string, quantity = 1) => {
      const product = products.find((p) => p.id === productId);
      if (!product) return;
      if (product.availability === 'out_of_stock') {
        pushToast(`${product.name} is currently out of stock.`, 'error');
        return;
      }
      setCart((prev) => {
        const existing = prev.find((item) => item.productId === productId);
        if (existing) {
          const nextQty = Math.min(product.stock || 99, existing.quantity + quantity);
          return prev.map((item) =>
            item.productId === productId ? { ...item, quantity: nextQty } : item
          );
        }
        return [...prev, { productId, quantity: Math.max(1, quantity) }];
      });
      trackAddToCart(product, quantity);
      pushToast(`Added ${product.name} to cart.`);
    },
    [products, pushToast]
  );

  const updateCartQty = useCallback(
    (productId: string, quantity: number) => {
      if (quantity <= 0) {
        setCart((prev) => prev.filter((item) => item.productId !== productId));
        return;
      }
      const product = products.find((p) => p.id === productId);
      const maxStock = product?.stock || 99;
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.min(maxStock, quantity) }
            : item
        )
      );
    },
    [products]
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      pushToast('Item removed from cart.', 'info');
    },
    [pushToast]
  );

  const clearCart = useCallback(() => setCart([]), []);

  const recordOrder = useCallback((order: Order) => {
    setOrders((prev) => [order, ...prev]);
    // Decrement demo local stock when paid or COD confirmed
    if (order.paymentStatus === 'paid' || order.paymentMethod === 'cod') {
      setProducts((prev) =>
        prev.map((p) => {
          const line = order.items.find((i) => i.productId === p.id);
          if (!line) return p;
          const nextStock = Math.max(0, p.stock - line.quantity);
          return { ...p, stock: nextStock, availability: deriveAvailability(nextStock) };
        })
      );
    }
  }, []);

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  }, []);

  const recordEnquiry = useCallback((enquiry: Enquiry) => {
    setEnquiries((prev) => [enquiry, ...prev]);
  }, []);

  const updateEnquiryStatus = useCallback((enquiryId: string, status: Enquiry['status']) => {
    setEnquiries((prev) => prev.map((e) => (e.id === enquiryId ? { ...e, status } : e)));
  }, []);

  const addProduct = useCallback(
    (input: Omit<Product, 'id' | 'slug' | 'availability' | 'createdAt'>): Product => {
      const id = makeId('PRD');
      const baseSlug = slugify(input.name) || id.toLowerCase();
      const product: Product = {
        ...input,
        id,
        slug: `${baseSlug}-${id.slice(-4).toLowerCase()}`,
        availability: deriveAvailability(input.stock),
        createdAt: new Date().toISOString(),
      };
      setProducts((prev) => [product, ...prev]);
      pushToast(`Product "${product.name}" added.`);
      return product;
    },
    [pushToast]
  );

  const updateProduct = useCallback(
    (id: string, patch: Partial<Product>) => {
      setProducts((prev) =>
        prev.map((p) => {
          if (p.id !== id) return p;
          const nextStock = patch.stock ?? p.stock;
          return {
            ...p,
            ...patch,
            availability: patch.availability ?? deriveAvailability(nextStock),
          };
        })
      );
      pushToast('Product updated.');
    },
    [pushToast]
  );

  const deleteProduct = useCallback(
    (id: string) => {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      setCart((prev) => prev.filter((item) => item.productId !== id));
      pushToast('Product deleted.', 'info');
    },
    [pushToast]
  );

  const resetDemoCatalog = useCallback(() => {
    setProducts(DEFAULT_PRODUCTS);
    setCategories(DEFAULT_CATEGORIES);
    pushToast('Demo catalog restored to defaults.', 'info');
  }, [pushToast]);

  const updateCategory = useCallback(
    (slug: CategorySlug, patch: Partial<Category>) => {
      setCategories((prev) => prev.map((c) => (c.slug === slug ? { ...c, ...patch } : c)));
      pushToast('Category updated.');
    },
    [pushToast]
  );

  const updateSettings = useCallback(
    (patch: Partial<StoreSettings>) => {
      setSettings((prev) => ({ ...prev, ...patch }));
      pushToast('Store settings saved.');
    },
    [pushToast]
  );

  const setAdminSession = useCallback((session: AdminSession | null) => {
    setAdminSessionState(session);
    if (session) {
      writeLocal(STORAGE_KEYS.adminSession, session);
    } else {
      removeLocal(STORAGE_KEYS.adminSession);
    }
  }, []);

  const logoutAdmin = useCallback(() => {
    setAdminSessionState(null);
    removeLocal(STORAGE_KEYS.adminSession);
    pushToast('Signed out of Admin Dashboard.', 'info');
  }, [pushToast]);

  const cartStats = useMemo(() => {
    let count = 0;
    let subtotal = 0;
    let originalTotal = 0;
    for (const item of cart) {
      const p = products.find((prod) => prod.id === item.productId);
      if (!p) continue;
      count += item.quantity;
      subtotal += p.offerPrice * item.quantity;
      originalTotal += p.originalPrice * item.quantity;
    }
    const discountTotal = Math.max(0, originalTotal - subtotal);
    const shippingFee =
      subtotal === 0
        ? 0
        : subtotal >= settings.freeShippingThreshold
          ? 0
          : settings.standardShippingFee;
    return {
      cartCount: count,
      cartSubtotal: subtotal,
      cartOriginalTotal: originalTotal,
      cartDiscountTotal: discountTotal,
      shippingFee,
      cartTotal: subtotal + shippingFee,
    };
  }, [cart, products, settings]);

  const value: StoreContextValue = {
    products,
    categories,
    cart,
    ...cartStats,
    orders,
    enquiries,
    settings,
    adminSession,
    toasts,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    recordOrder,
    updateOrderStatus,
    recordEnquiry,
    updateEnquiryStatus,
    addProduct,
    updateProduct,
    deleteProduct,
    resetDemoCatalog,
    updateCategory,
    updateSettings,
    setAdminSession,
    logoutAdmin,
    pushToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
