import crypto from 'crypto';

interface VerifyBody {
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
}

interface VercelReq {
  method?: string;
  body?: VerifyBody | string;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

/**
 * Vercel Serverless Function: POST /api/payments/verify
 * Cryptographically verifies Razorpay HMAC-SHA256 payment signatures
 * using constant-time comparison before marking any order as paid.
 */
export default async function handler(req: VercelReq, res: VercelRes) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const keySecret = process.env.RAZORPAY_KEY_SECRET || '';
  if (!keySecret) {
    return res.status(503).json({
      verified: false,
      error: 'Payment verification secret RAZORPAY_KEY_SECRET is not configured.',
    });
  }

  try {
    const rawBody = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = rawBody as VerifyBody;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        verified: false,
        error: 'Missing Razorpay payment verification parameters.',
      });
    }

    const expectedHex = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const expectedBuf = Buffer.from(expectedHex, 'hex');
    const receivedBuf = Buffer.from(razorpay_signature, 'hex');

    const isValid =
      expectedBuf.length === receivedBuf.length &&
      crypto.timingSafeEqual(expectedBuf, receivedBuf);

    if (!isValid) {
      return res.status(400).json({
        verified: false,
        error: 'Payment signature verification failed.',
      });
    }

    return res.status(200).json({
      ok: true,
      verified: true,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
    });
  } catch {
    return res.status(400).json({
      verified: false,
      error: 'Invalid payment verification payload.',
    });
  }
}
