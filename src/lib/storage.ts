export const STORAGE_KEYS = {
  products: 'sltc_products_v5',
  categories: 'sltc_categories_v5',
  cart: 'sltc_cart_v1',
  orders: 'sltc_orders_v1',
  enquiries: 'sltc_enquiries_v1',
  settings: 'sltc_settings_v2',
  adminSession: 'sltc_admin_session_v1',
  introSeen: 'sltc_intro_seen_v1',
} as const;

export function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function writeLocal<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota or privacy-mode storage errors
  }
}

export function removeLocal(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore
  }
}

export function hasSeenIntroThisSession(): boolean {
  try {
    return window.sessionStorage.getItem(STORAGE_KEYS.introSeen) === '1';
  } catch {
    return false;
  }
}

export function markIntroSeenThisSession(): void {
  try {
    window.sessionStorage.setItem(STORAGE_KEYS.introSeen, '1');
  } catch {
    // Ignore
  }
}
