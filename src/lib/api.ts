import { SITE } from '../config/site';
import { CustomerDetails, Order, PaymentMethod } from '../types';

export interface ContactPayload {
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // honeypot
  turnstileToken?: string;
  source: 'contact' | 'printing' | 'home';
}

export interface ApiResponse<T> {
  ok: boolean;
  data?: T;
  error?: string;
  code?: string;
  mode: 'api' | 'demo_local';
}

async function safeJsonFetch<T>(
  path: string,
  options: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const res = await fetch(`${SITE.apiBaseUrl}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { ok: false, error: 'Payment API endpoint is unavailable.', mode: 'demo_local' };
    }
    const body = (await res.json()) as { error?: string; code?: string; data?: T } & T;
    if (!res.ok) {
      return {
        ok: false,
        error: body.error || `Request failed (${res.status})`,
        code: body.code,
        mode: 'api',
      };
    }
    return { ok: true, data: (body.data ?? body) as T, mode: 'api' };
  } catch {
    return { ok: false, error: 'Network error connecting to payment server.', mode: 'demo_local' };
  }
}

export async function submitContactEnquiry(payload: ContactPayload) {
  return safeJsonFetch<{ id: string; message: string }>('/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function createServerOrder(payload: {
  orderNumber: string;
  customer: CustomerDetails;
  items: Array<{ productId: string; quantity: number }>;
  paymentMethod: PaymentMethod;
  amountInr: number;
}) {
  return safeJsonFetch<{
    order?: Partial<Order>;
    razorpayOrderId?: string;
    razorpayKeyId?: string;
    amount?: number;
    currency?: string;
    totalAmount?: number;
    shippingFee?: number;
    subtotal?: number;
  }>('/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function verifyRazorpayPayment(payload: {
  orderId: string;
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}) {
  return safeJsonFetch<{ verified: boolean }>('/payments/verify', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function adminLoginRequest(username: string, password: string) {
  return safeJsonFetch<{ token: string; username: string }>('/admin/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}
