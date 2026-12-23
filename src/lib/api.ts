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
      return { ok: false, error: 'Backend API unavailable in static preview.', mode: 'demo_local' };
    }
    const body = (await res.json()) as { error?: string; data?: T } & T;
    if (!res.ok) {
      return { ok: false, error: body.error || `Request failed (${res.status})`, mode: 'api' };
    }
    return { ok: true, data: (body.data ?? body) as T, mode: 'api' };
  } catch {
    return { ok: false, error: 'Network error or API not deployed.', mode: 'demo_local' };
  }
}

export async function submitContactEnquiry(payload: ContactPayload) {
  return safeJsonFetch<{ id: string; message: string }>('/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function createServerOrder(payload: {
  customer: CustomerDetails;
  items: Array<{ productId: string; quantity: number }>;
  paymentMethod: PaymentMethod;
}) {
  return safeJsonFetch<{
    order: Partial<Order>;
    razorpayOrderId?: string;
    razorpayKeyId?: string;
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
