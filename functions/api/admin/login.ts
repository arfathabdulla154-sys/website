/**
 * Cloudflare Pages Function: POST /api/admin/login
 * Authenticates admin credentials strictly against server-side env secrets.
 */
interface Env {
  ADMIN_USERNAME?: string;
  ADMIN_PASSWORD?: string;
  ADMIN_TOKEN_SECRET?: string;
}

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  if (!context.env.ADMIN_USERNAME || !context.env.ADMIN_PASSWORD || !context.env.ADMIN_TOKEN_SECRET) {
    return json(
      { error: 'Admin credentials are not configured in server environment variables.' },
      503
    );
  }

  try {
    const body = (await context.request.json()) as { username?: string; password?: string };
    const u = (body.username || '').trim();
    const p = body.password || '';

    if (
      !timingSafeEqual(u, context.env.ADMIN_USERNAME) ||
      !timingSafeEqual(p, context.env.ADMIN_PASSWORD)
    ) {
      return json({ error: 'Invalid username or password.' }, 401);
    }

    const exp = Date.now() + 1000 * 60 * 60 * 8;
    const payload = btoa(JSON.stringify({ u, exp, role: 'admin' }));
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      enc.encode(context.env.ADMIN_TOKEN_SECRET),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );
    const sig = [...new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(payload)))]
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');

    return json({ ok: true, username: u, token: `${payload}.${sig}` });
  } catch {
    return json({ error: 'Invalid request body.' }, 400);
  }
};
