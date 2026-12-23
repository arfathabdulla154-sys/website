/**
 * Cloudflare Pages Function: POST /api/contact
 * Validates input, blocks honeypot spam, optionally verifies Cloudflare Turnstile,
 * and emails info@shreelakhsmitex.com via Resend HTTP API using server-only secrets.
 */
interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
}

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

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  try {
    const body = (await context.request.json()) as ContactBody;

    // Honeypot spam protection
    if (body.website && body.website.trim().length > 0) {
      return json({ ok: true, id: 'ignored' });
    }

    const name = (body.name || '').trim();
    const phone = (body.phone || '').trim();
    const email = (body.email || '').trim();
    const subject = (body.subject || 'Website Enquiry').trim();
    const message = (body.message || '').trim();

    if (name.length < 2 || !/^[+\d][\d\s-]{7,16}$/.test(phone)) {
      return json({ error: 'Please provide a valid name and phone number.' }, 400);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return json({ error: 'Please provide a valid email address.' }, 400);
    }
    if (message.length < 8 || message.length > 4000) {
      return json({ error: 'Message must be between 8 and 4000 characters.' }, 400);
    }

    // Optional Turnstile verification when secret key is configured
    if (context.env.TURNSTILE_SECRET_KEY) {
      const token = body.turnstileToken || '';
      const verifyRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          secret: context.env.TURNSTILE_SECRET_KEY,
          response: token,
        }),
      });
      const verifyData = (await verifyRes.json()) as { success?: boolean };
      if (!verifyData.success) {
        return json({ error: 'CAPTCHA verification failed. Please retry.' }, 403);
      }
    }

    if (!context.env.RESEND_API_KEY) {
      return json(
        { error: 'Email service secret RESEND_API_KEY is not configured yet.' },
        503
      );
    }

    const toEmail = context.env.CONTACT_TO_EMAIL || 'info@shreelakhsmitex.com';
    const fromEmail =
      context.env.CONTACT_FROM_EMAIL || 'Shree Lakshmi Website <noreply@shreelakhsmitex.com>';

    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${context.env.RESEND_API_KEY}`,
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
      return json({ error: 'Failed to deliver enquiry email. Please try again later.' }, 502);
    }

    const result = (await resendRes.json()) as { id?: string };
    return json({ ok: true, id: result.id || 'sent', message: 'Enquiry sent successfully.' });
  } catch {
    return json({ error: 'Invalid request payload.' }, 400);
  }
};
