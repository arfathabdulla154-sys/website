interface ContactBody {
  name?: string;
  phone?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string;
  turnstileToken?: string;
  source?: string;
}

interface VercelReq {
  method?: string;
  body?: ContactBody | string;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

/**
 * Vercel Serverless Function: POST /api/contact
 * Validates enquiries, filters honeypot spam, optionally checks Turnstile,
 * and delivers emails to info@shreelakhsmitex.com via Resend HTTP API.
 */
export default async function handler(req: VercelReq, res: VercelRes) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  try {
    const rawBody = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const body = rawBody as ContactBody;

    // Honeypot anti-spam check
    if (body.website && body.website.trim().length > 0) {
      return res.status(200).json({ ok: true, id: 'ignored' });
    }

    const name = (body.name || '').trim();
    const phone = (body.phone || '').trim();
    const email = (body.email || '').trim();
    const subject = (body.subject || 'Website Enquiry').trim();
    const message = (body.message || '').trim();

    if (name.length < 2 || !/^[+\d][\d\s-]{7,16}$/.test(phone)) {
      return res.status(400).json({ error: 'Please provide a valid name and phone number.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (message.length < 8 || message.length > 4000) {
      return res.status(400).json({ error: 'Message must be between 8 and 4000 characters.' });
    }

    // Optional Turnstile verification
    if (process.env.TURNSTILE_SECRET_KEY) {
      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: process.env.TURNSTILE_SECRET_KEY,
          response: body.turnstileToken || '',
        }),
      });
      const verifyData = (await verifyRes.json()) as { success?: boolean };
      if (!verifyData.success) {
        return res.status(403).json({ error: 'CAPTCHA verification failed. Please retry.' });
      }
    }

    if (!process.env.RESEND_API_KEY) {
      return res.status(503).json({
        error: 'Email service secret RESEND_API_KEY is not configured in Vercel yet.',
      });
    }

    const toEmail = process.env.CONTACT_TO_EMAIL || 'info@shreelakhsmitex.com';
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || 'Shree Lakshmi Website <noreply@shreelakhsmitex.com>';

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Website Enquiry] ${subject}`,
        text: `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nSource: ${body.source || 'contact'}\n\nMessage:\n${message}`,
      }),
    });

    if (!resendRes.ok) {
      return res.status(502).json({ error: 'Failed to deliver enquiry email. Please try again.' });
    }

    const result = (await resendRes.json()) as { id?: string };
    return res.status(200).json({ ok: true, id: result.id || 'sent', message: 'Enquiry sent successfully.' });
  } catch {
    return res.status(400).json({ error: 'Invalid request payload.' });
  }
}
