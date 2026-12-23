import { SITE } from '../config/site';
import { Order, Product } from '../types';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;

/**
 * Initializes Google Tag Manager OR standalone GA4 (never both blindly,
 * avoiding duplicate page_view/ecommerce hits when GA4 runs through GTM).
 * If neither ID is configured in .env, runs cleanly in dataLayer-only mode.
 */
export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  window.dataLayer = window.dataLayer || [];

  const { gtmId, ga4Id, googleAdsId } = SITE.integrations;

  if (gtmId) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
    document.head.appendChild(s);
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    return;
  }

  const primaryTagId = ga4Id || googleAdsId;
  if (!primaryTagId) return;

  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args as unknown as Record<string, unknown>);
  };
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryTagId)}`;
  document.head.appendChild(s);
  window.gtag('js', new Date());
  if (ga4Id) window.gtag('config', ga4Id, { send_page_view: false });
  if (googleAdsId) window.gtag('config', googleAdsId);
}

function pushEvent(event: string, payload: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...payload });
  if (typeof window.gtag === 'function' && !SITE.integrations.gtmId) {
    window.gtag('event', event, payload);
  }
}

export function trackPageView(path: string, title: string): void {
  pushEvent('page_view', {
    page_path: path,
    page_title: title,
    page_location: `${SITE.domain}${path}`,
  });
}

export function trackViewItem(product: Product): void {
  pushEvent('view_item', {
    currency: SITE.currency,
    value: product.offerPrice,
    items: [
      {
        item_id: product.sku,
        item_name: product.name,
        item_category: product.category,
        price: product.offerPrice,
        quantity: 1,
      },
    ],
  });
}

export function trackAddToCart(product: Product, quantity: number): void {
  pushEvent('add_to_cart', {
    currency: SITE.currency,
    value: product.offerPrice * quantity,
    items: [
      {
        item_id: product.sku,
        item_name: product.name,
        item_category: product.category,
        price: product.offerPrice,
        quantity,
      },
    ],
  });
}

export function trackBeginCheckout(total: number, itemCount: number): void {
  pushEvent('begin_checkout', {
    currency: SITE.currency,
    value: total,
    item_count: itemCount,
  });
}

export function trackPurchase(order: Order): void {
  pushEvent('purchase', {
    transaction_id: order.orderNumber,
    currency: SITE.currency,
    value: order.totalAmount,
    shipping: order.shippingFee,
    items: order.items.map((i) => ({
      item_id: i.productId,
      item_name: i.name,
      price: i.unitPrice,
      quantity: i.quantity,
    })),
  });
  if (SITE.integrations.googleAdsId && SITE.integrations.googleAdsPurchaseLabel) {
    pushEvent('conversion', {
      send_to: `${SITE.integrations.googleAdsId}/${SITE.integrations.googleAdsPurchaseLabel}`,
      value: order.totalAmount,
      currency: SITE.currency,
      transaction_id: order.orderNumber,
    });
  }
}

export function trackContactSubmit(source: string): void {
  pushEvent('generate_lead', { form_source: source });
  if (SITE.integrations.googleAdsId && SITE.integrations.googleAdsLeadLabel) {
    pushEvent('conversion', {
      send_to: `${SITE.integrations.googleAdsId}/${SITE.integrations.googleAdsLeadLabel}`,
    });
  }
}

export function trackPhoneClick(): void {
  pushEvent('phone_click', { phone_number: SITE.phoneDisplay });
  if (SITE.integrations.googleAdsId && SITE.integrations.googleAdsPhoneLabel) {
    pushEvent('conversion', {
      send_to: `${SITE.integrations.googleAdsId}/${SITE.integrations.googleAdsPhoneLabel}`,
    });
  }
}
