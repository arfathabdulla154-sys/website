import { ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactForm } from '../components/ContactForm';
import { SEO } from '../components/SEO';
import { SITE } from '../config/site';
import { FAQS } from '../data/faqs';
import { trackPhoneClick } from '../lib/analytics';
import { buildBreadcrumbSchema } from '../lib/seo';

export function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <SEO
        title="Contact Us"
        description="Contact Shree Lakshmi Textiles & Cosmetics at Mariam Plaza, Vrindavan Lane, Chalai, Thiruvananthapuram. Call +91 7736464652 or email info@shreelakhsmitex.com."
        path="/contact"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Contact Us', url: '/contact' },
          ]),
        ]}
      />

      <section className="bg-dark-radial text-ivory py-16 lg:py-20 border-b border-gold/25">
        <div className="container-lux">
          <Breadcrumb dark items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />
          <span className="eyebrow">Get in Touch</span>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-gold mt-2">
            Contact Us
          </h1>
          <p className="text-ivory/75 max-w-2xl mt-3 text-sm sm:text-base">
            Reach us directly by phone, email, or submit an enquiry for textiles, garments,
            promotional textile printing, fashion accessories, or cosmetics.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-16 lg:py-20">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-matte text-ivory rounded-sm p-8 border border-gold/30 space-y-6 shadow-luxury">
              <div>
                <span className="eyebrow">Direct Details</span>
                <h2 className="font-heading font-bold text-2xl text-gold mt-1">
                  {SITE.name}
                </h2>
                <p className="text-xs text-ivory/60 mt-1">Established {SITE.established}</p>
              </div>

              <ul className="space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-sm bg-gold/15 text-gold grid place-items-center shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-nav text-[10px] uppercase tracking-[0.18em] text-gold-light">
                      Phone
                    </p>
                    <a
                      href={SITE.phoneHref}
                      onClick={() => trackPhoneClick()}
                      className="text-ivory font-semibold hover:text-gold transition-colors text-base"
                    >
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-sm bg-gold/15 text-gold grid place-items-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-nav text-[10px] uppercase tracking-[0.18em] text-gold-light">
                      Email
                    </p>
                    <a
                      href={SITE.emailHref}
                      className="text-ivory hover:text-gold transition-colors break-all"
                    >
                      {SITE.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-sm bg-gold/15 text-gold grid place-items-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-nav text-[10px] uppercase tracking-[0.18em] text-gold-light">
                      Showroom Address
                    </p>
                    <p className="text-ivory/80 leading-relaxed mt-0.5">{SITE.address}</p>
                    <a
                      href={SITE.mapsLinkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-2 text-xs text-gold underline underline-offset-4 hover:text-gold-light"
                    >
                      View Directions →
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-sm overflow-hidden border border-matte/15 shadow-card h-72">
              <iframe
                title={`${SITE.name} map`}
                src={SITE.mapsEmbedUrl}
                loading="lazy"
                className="w-full h-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white border border-matte/10 rounded-sm p-6 sm:p-10 shadow-card">
            <span className="eyebrow">Email Enquiry Form</span>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl text-matte mt-1 mb-2">
              Send Us a Message
            </h2>
            <p className="text-sm text-charcoal/70 mb-6">
              Submissions are validated server-side and delivered to{' '}
              <a href={SITE.emailHref} className="underline font-medium hover:text-gold-luxury">
                {SITE.email}
              </a>
              .
            </p>
            <ContactForm source="contact" />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-beige py-16 lg:py-20 border-t border-matte/5">
        <div className="container-lux max-w-3xl">
          <div className="text-center mb-10">
            <span className="eyebrow">Quick Answers</span>
            <h2 className="font-heading font-bold text-3xl text-matte mt-1.5">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="bg-white border border-matte/10 rounded-sm overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-heading font-semibold text-sm sm:text-base text-matte"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-gold-luxury shrink-0 transition-transform ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="px-5 pb-5 text-sm text-charcoal/75 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
