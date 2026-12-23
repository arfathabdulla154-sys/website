import { CheckCircle2, Mail, Send, Shield } from 'lucide-react';
import React, { useState } from 'react';
import { SITE } from '../config/site';
import { useStore } from '../context/StoreContext';
import { trackContactSubmit } from '../lib/analytics';
import { submitContactEnquiry } from '../lib/api';
import { makeId } from '../lib/format';

interface ContactFormProps {
  source: 'contact' | 'printing' | 'home';
  dark?: boolean;
  defaultSubject?: string;
}

export function ContactForm({ source, dark = false, defaultSubject = '' }: ContactFormProps) {
  const { recordEnquiry, pushToast } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);

    if (honeypot.trim().length > 0) {
      // Silently ignore spam bot submission
      setStatus({ type: 'success', text: 'Thank you. Your enquiry has been received.' });
      return;
    }

    if (name.trim().length < 2) {
      setStatus({ type: 'error', text: 'Please enter your full name.' });
      return;
    }
    if (!/^[+\d][\d\s-]{7,16}$/.test(phone.trim())) {
      setStatus({ type: 'error', text: 'Please enter a valid phone number.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (message.trim().length < 8) {
      setStatus({ type: 'error', text: 'Please include a short message (at least 8 characters).' });
      return;
    }

    setSubmitting(true);
    const res = await submitContactEnquiry({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      subject: subject.trim() || 'Website Enquiry',
      message: message.trim(),
      website: honeypot,
      source,
    });
    setSubmitting(false);

    recordEnquiry({
      id: makeId('ENQ'),
      createdAt: new Date().toISOString(),
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      subject: subject.trim() || 'Website Enquiry',
      message: message.trim(),
      status: 'new',
      source,
      deliveredVia: res.ok && res.mode === 'api' ? 'api' : 'demo_local',
    });

    trackContactSubmit(source);

    if (res.ok && res.mode === 'api') {
      setStatus({
        type: 'success',
        text: `Thank you! Your message has been sent to ${SITE.email}. Our team will respond shortly.`,
      });
      pushToast('Enquiry sent successfully.');
    } else if (!res.ok && res.mode === 'api') {
      setStatus({
        type: 'error',
        text: res.error || `Unable to deliver via email API right now. Please email ${SITE.email} directly.`,
      });
      return;
    } else {
      setStatus({
        type: 'success',
        text: `Demo mode: enquiry saved to the Admin Inbox. Configure RESEND_API_KEY in Cloudflare Pages to email ${SITE.email} automatically.`,
      });
      pushToast('Enquiry logged in Admin Inbox (demo mode).', 'info');
    }

    setName('');
    setPhone('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  const inputClass = dark ? 'input-dark' : 'input-lux';
  const labelClass = `block font-nav text-[11px] font-semibold uppercase tracking-[0.14em] mb-1.5 ${
    dark ? 'text-gold-light' : 'text-charcoal/75'
  }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot anti-spam field */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${source}-name`} className={labelClass}>
            Full Name *
          </label>
          <input
            id={`${source}-name`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`${source}-phone`} className={labelClass}>
            Phone Number *
          </label>
          <input
            id={`${source}-phone`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 XXXXX XXXXX"
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${source}-email`} className={labelClass}>
            Email Address *
          </label>
          <input
            id={`${source}-email`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor={`${source}-subject`} className={labelClass}>
            Subject
          </label>
          <input
            id={`${source}-subject`}
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Product, bulk order or printing quote"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${source}-message`} className={labelClass}>
          Message *
        </label>
        <textarea
          id={`${source}-message`}
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your fabric, garment, printing, accessory, or cosmetics requirement..."
          className={inputClass}
        />
      </div>

      {/* Turnstile CAPTCHA Integration Notice */}
      <div
        className={`flex items-center gap-2 text-[11px] px-3 py-2 rounded-sm border ${
          dark
            ? 'border-gold/20 bg-white/5 text-ivory/65'
            : 'border-matte/10 bg-beige/50 text-charcoal/65'
        }`}
      >
        <Shield className="w-3.5 h-3.5 text-gold-luxury shrink-0" />
        <span>
          Protected by server-side validation, honeypot spam guard &amp; Cloudflare Turnstile slot
          (configure <code>VITE_TURNSTILE_SITE_KEY</code> before launch).
        </span>
      </div>

      {status && (
        <div
          role="status"
          className={`flex items-start gap-2.5 px-4 py-3 rounded-sm text-sm border ${
            status.type === 'success'
              ? 'bg-emerald-900/15 border-emerald-500/40 text-emerald-700 dark:text-emerald-200'
              : 'bg-red-900/15 border-red-500/40 text-red-600'
          } ${dark && status.type === 'success' ? '!text-emerald-200' : ''} ${
            dark && status.type === 'error' ? '!text-red-300' : ''
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{status.text}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={submitting} className="btn-gold disabled:opacity-60">
          <Send className="w-4 h-4" />
          {submitting ? 'Sending...' : 'Send Enquiry'}
        </button>
        <a
          href={SITE.emailHref}
          className={`inline-flex items-center gap-1.5 text-xs underline underline-offset-4 ${
            dark ? 'text-ivory/75 hover:text-gold' : 'text-charcoal/75 hover:text-gold-luxury'
          }`}
        >
          <Mail className="w-3.5 h-3.5" />
          Or email {SITE.email} directly
        </a>
      </div>
    </form>
  );
}
