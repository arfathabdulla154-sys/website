/**
 * Cloudflare Pages Function: POST /api/orders
 * Server-side order intake & Razorpay Order creation (TEST or LIVE via env vars).
 * NEVER invent or hardcode merchant credentials.
 */
interface Env {
  RAZORPAY_KEY_ID?: string;
  RAZORPAY_KEY_SECRET?: string;
}

interface OrderBody {
  customer?: { fullName?: string; phone?: string; email?: string; pincode?: string };
  items?: Array<{ productId: string; quantity: number }>;
  paymentMethod?: 'razorpay_test' | 'cod';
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

    // In production, recompute total strictly from your D1 database product prices!
    if (
      body.paymentMethod === 'razorpay_test' &&
      context.env.RAZORPAY_KEY_ID &&
      context.env.RAZORPAY_KEY_SECRET
    ) {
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
          receipt: `sltc_${Date.now()}`,
        }),
      });
      if (!rzpRes.ok) {
        return json({ error: 'Unable to initialize Razorpay order.' }, 502);
      }
      const rzpOrder = (await rzpRes.json()) as { id: string };
      return json({
        ok: true,
        razorpayOrderId: rzpOrder.id,
        razorpayKeyId: context.env.RAZORPAY_KEY_ID,
      });
    }

    return json({ ok: true, mode: 'pending_gateway_setup' });
  } catch {
    return json({ error: 'Invalid order payload.' }, 400);
  }
};
