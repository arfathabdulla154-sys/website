/**
 * Cloudflare Pages Function: POST /api/orders
 * Server-side order intake & Razorpay Order creation via env secrets.
 * Supports UPI (GPay, PhonePe, Paytm), Cards, Net Banking, Wallets & International Cards.
 */
interface Env {
  RAZORPAY_KEY_ID?: string;
  RAZORPAY_KEY_SECRET?: string;
}

interface OrderBody {
  orderNumber?: string;
  customer?: { fullName?: string; phone?: string; email?: string; pincode?: string };
  items?: Array<{ productId: string; quantity: number }>;
  paymentMethod?: 'razorpay' | 'cod';
  amountInr?: number;
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    const body = (await context.request.json()) as OrderBody;
    if (!body.customer?.fullName || !body.items || body.items.length === 0) {
      return json({ error: 'Missing customer details or order items.' }, 400);
    }

    if (body.paymentMethod === 'cod') {
      return json({ ok: true, paymentMethod: 'cod' });
    }

    if (!context.env.RAZORPAY_KEY_ID || !context.env.RAZORPAY_KEY_SECRET) {
      return json(
        {
          error:
            'Online payment gateway (Razorpay) is awaiting activation. Configure RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in server environment variables.',
          code: 'GATEWAY_NOT_CONFIGURED',
        },
        503
      );
    }

    const amountPaise = Math.max(100, Math.round((body.amountInr || 100) * 100));
    const basicAuth = btoa(`${context.env.RAZORPAY_KEY_ID}:${context.env.RAZORPAY_KEY_SECRET}`);
    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basicAuth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: 'INR',
        receipt: (body.orderNumber || `SLTC-${Date.now()}`).slice(0, 40),
        payment_capture: 1,
      }),
    });

    if (!rzpRes.ok) {
      return json({ error: 'Unable to initialize Razorpay order.' }, 502);
    }

    const rzpOrder = (await rzpRes.json()) as { id: string; amount: number; currency: string };
    return json({
      ok: true,
      razorpayOrderId: rzpOrder.id,
      razorpayKeyId: context.env.RAZORPAY_KEY_ID,
      amount: rzpOrder.amount,
      currency: rzpOrder.currency,
    });
  } catch {
    return json({ error: 'Invalid order payload.' }, 400);
  }
};
