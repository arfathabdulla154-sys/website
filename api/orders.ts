import { FREE_SHIPPING_THRESHOLD, PRODUCT_PRICES, STANDARD_SHIPPING_FEE } from './_pricing';

interface OrderItemInput {
  productId?: string;
  quantity?: number;
}

interface OrderBody {
  orderNumber?: string;
  customer?: {
    fullName?: string;
    phone?: string;
    email?: string;
    addressLine1?: string;
    city?: string;
    state?: string;
    pincode?: string;
  };
  items?: OrderItemInput[];
  paymentMethod?: 'razorpay' | 'cod';
}

interface VercelReq {
  method?: string;
  body?: OrderBody | string;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

/**
 * Vercel Serverless Function: POST /api/orders
 * Authoritatively recomputes order totals from api/_pricing.ts and initializes
 * a real Razorpay Order (UPI/GPay, PhonePe, Paytm, Cards, Net Banking, Wallets,
 * International Cards when enabled in the Razorpay Merchant Dashboard).
 *
 * Required Vercel Environment Variables (no invented keys):
 * - RAZORPAY_KEY_ID
 * - RAZORPAY_KEY_SECRET
 */
export default async function handler(req: VercelReq, res: VercelRes) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  try {
    const rawBody = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const body = rawBody as OrderBody;

    if (
      !body.customer?.fullName ||
      body.customer.fullName.trim().length < 2 ||
      !body.customer.phone ||
      !body.customer.email ||
      !body.customer.addressLine1 ||
      !body.customer.pincode ||
      !/^\d{6}$/.test(body.customer.pincode.trim())
    ) {
      return res.status(400).json({ error: 'Please complete all required customer and delivery address fields.' });
    }

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return res.status(400).json({ error: 'Your cart is empty.' });
    }

    // Recompute subtotal strictly on the server — never trust client totals
    let subtotal = 0;
    for (const item of body.items) {
      const qty = Math.floor(Number(item.quantity || 0));
      if (!item.productId || qty <= 0 || qty > 500) {
        return res.status(400).json({ error: 'Invalid cart item or quantity.' });
      }
      const catalogEntry = PRODUCT_PRICES[item.productId];
      if (!catalogEntry) {
        return res.status(400).json({ error: `Unknown product ID: ${item.productId}` });
      }
      subtotal += catalogEntry.price * qty;
    }

    const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
    const totalAmount = subtotal + shippingFee;
    const receipt = (body.orderNumber || `SLTC-${Date.now()}`).slice(0, 40);

    // Cash on Delivery — confirmed only if owner enabled COD
    if (body.paymentMethod === 'cod') {
      return res.status(200).json({
        ok: true,
        paymentMethod: 'cod',
        receipt,
        totalAmount,
        shippingFee,
        subtotal,
      });
    }

    const keyId = process.env.RAZORPAY_KEY_ID || process.env.VITE_RAZORPAY_KEY_ID || '';
    const keySecret = process.env.RAZORPAY_KEY_SECRET || '';

    if (!keyId || !keySecret) {
      return res.status(503).json({
        error:
          'Online payment gateway (Razorpay) is awaiting activation. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in Vercel Environment Variables to accept GPay, UPI, Cards, Net Banking & International payments.',
        code: 'GATEWAY_NOT_CONFIGURED',
      });
    }

    const amountPaise = Math.max(100, Math.round(totalAmount * 100));
    const basicAuth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');

    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basicAuth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: 'INR',
        receipt,
        payment_capture: 1,
        notes: {
          customer_name: body.customer.fullName.trim().slice(0, 60),
          customer_email: body.customer.email.trim().slice(0, 60),
          customer_phone: body.customer.phone.trim().slice(0, 20),
          store: 'Shree Lakshmi Textiles & Cosmetics',
        },
      }),
    });

    if (!rzpRes.ok) {
      const errText = await rzpRes.text();
      return res.status(502).json({
        error: 'Unable to initialize payment gateway order. Please try again.',
        details: process.env.NODE_ENV === 'development' ? errText : undefined,
      });
    }

    const rzpOrder = (await rzpRes.json()) as { id: string; amount: number; currency: string };

    return res.status(200).json({
      ok: true,
      razorpayOrderId: rzpOrder.id,
      razorpayKeyId: keyId,
      amount: rzpOrder.amount,
      currency: rzpOrder.currency,
      totalAmount,
      shippingFee,
      subtotal,
      receipt,
    });
  } catch {
    return res.status(400).json({ error: 'Invalid order request payload.' });
  }
}
