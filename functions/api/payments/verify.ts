/**
 * Cloudflare Pages Function: POST /api/payments/verify
 * Verifies Razorpay HMAC-SHA256 payment signature using Web Crypto API.
 */
interface Env {
  RAZORPAY_KEY_SECRET?: string;
}

interface VerifyBody {
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function hexEncode(buf: ArrayBuffer): string {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    if (!context.env.RAZORPAY_KEY_SECRET) {
      return json({ error: 'RAZORPAY_KEY_SECRET not configured.' }, 503);
    }
    const body = (await context.request.json()) as VerifyBody;
    if (!body.razorpay_order_id || !body.razorpay_payment_id || !body.razorpay_signature) {
      return json({ error: 'Missing payment verification parameters.' }, 400);
    }

    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      enc.encode(context.env.RAZORPAY_KEY_SECRET),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );
    const sigBuf = await crypto.subtle.sign(
      'HMAC',
      key,
      enc.encode(`${body.razorpay_order_id}|${body.razorpay_payment_id}`)
    );
    const expected = hexEncode(sigBuf);

    if (expected !== body.razorpay_signature) {
      return json({ verified: false, error: 'Signature verification failed.' }, 400);
    }

    return json({ verified: true });
  } catch {
    return json({ error: 'Invalid verification request.' }, 400);
  }
};
