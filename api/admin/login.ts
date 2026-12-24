import crypto from 'crypto';

interface LoginBody {
  username?: string;
  password?: string;
}

interface VercelReq {
  method?: string;
  body?: LoginBody | string;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

function safeEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

/**
 * Vercel Serverless Function: POST /api/admin/login
 * Authenticates admin credentials strictly against encrypted Vercel
 * Environment Variables (ADMIN_USERNAME, ADMIN_PASSWORD, ADMIN_TOKEN_SECRET).
 * Never hardcodes production passwords in code.
 */
export default async function handler(req: VercelReq, res: VercelRes) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const expectedUser = (process.env.ADMIN_USERNAME || '').trim();
  const expectedPass = process.env.ADMIN_PASSWORD || '';
  const tokenSecret = process.env.ADMIN_TOKEN_SECRET || '';

  if (!expectedUser || !expectedPass || !tokenSecret) {
    return res.status(503).json({
      error:
        'Admin login is not configured yet. Add ADMIN_USERNAME, ADMIN_PASSWORD, and ADMIN_TOKEN_SECRET in Vercel Settings -> Environment Variables and redeploy.',
    });
  }

  try {
    const rawBody = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const { username, password } = rawBody as LoginBody;
    const u = (username || '').trim();
    const p = password || '';

    if (!u || !p || !safeEqual(u, expectedUser) || !safeEqual(p, expectedPass)) {
      return res.status(401).json({ error: 'Invalid admin username or password.' });
    }

    const exp = Date.now() + 1000 * 60 * 60 * 8; // 8 hours
    const payload = Buffer.from(JSON.stringify({ u, exp, role: 'admin' })).toString('base64url');
    const sig = crypto.createHmac('sha256', tokenSecret).update(payload).digest('hex');

    return res.status(200).json({
      ok: true,
      username: u,
      token: `${payload}.${sig}`,
    });
  } catch {
    return res.status(400).json({ error: 'Invalid login request.' });
  }
}
