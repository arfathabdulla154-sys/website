import { Check, Printer } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ContactForm } from '../components/ContactForm';
import { Reveal } from '../components/Reveal';
import { SEO } from '../components/SEO';
import { PRINTING_SERVICES } from '../data/printing';
import { calcDiscountPercent, formatINR } from '../lib/format';
import { buildBreadcrumbSchema } from '../lib/seo';

export function TextilePrintingPage() {
  const promo = PRINTING_SERVICES.filter((s) => s.division === 'promotional');
  const custom = PRINTING_SERVICES.filter((s) => s.division === 'custom');

  return (
    <>
      <SEO
        title="Textile Printing"
        description="Promotional T-shirt printing, corporate uniform printing, bulk textile printing, and custom fabric designs in Thiruvananthapuram, Kerala."
        path="/textile-printing"
        image="/images/printing.jpg"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Textile Printing', url: '/textile-printing' },
          ]),
        ]}
      />

      <section className="relative bg-matte text-ivory py-16 lg:py-24 overflow-hidden border-b border-gold/25">
        <img
          src="/images/printing.jpg"
          alt="Promotional and custom textile printing"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-matte/95 via-matte/80 to-matte/55" />
        <div className="container-lux relative z-10">
          <Breadcrumb dark items={[{ label: 'Home', to: '/' }, { label: 'Textile Printing' }]} />
          <span className="eyebrow inline-flex items-center gap-1.5">
            <Printer className="w-3.5 h-3.5" />
            Promotional &amp; Custom Printing Works
          </span>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-gold mt-2">
            Textile Printing Services
          </h1>
          <p className="text-ivory/80 max-w-2xl mt-4 text-sm sm:text-base">
            From corporate uniforms and event T-shirts to bespoke motif printing directly on fabric
            rolls. All prices below are DEMO rates for planning — request an exact quote via email
            below.
          </p>
        </div>
      </section>

      {/* Promotional Printing */}
      <section className="bg-ivory py-20">
        <div className="container-lux">
          <Reveal className="mb-12">
            <span className="eyebrow">Promotional Textile Printing</span>
            <h2 className="font-heading font-bold text-3xl text-matte mt-1.5">
              Branding Prints for Teams, Events &amp; Campaigns
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {promo.map((svc) => {
              const off = calcDiscountPercent(svc.demoOriginalPrice, svc.demoOfferPrice);
              return (
                <div
                  key={svc.id}
                  className="bg-white border border-matte/10 rounded-sm overflow-hidden shadow-card flex flex-col"
                >
                  <img
                    src={svc.image}
                    alt={svc.title}
                    loading="lazy"
                    className="w-full aspect-[16/9] object-cover"
                  />
                  <div className="p-6 flex flex-col flex-1 space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-heading font-semibold text-xl text-matte">{svc.title}</h3>
                      <span className="px-2.5 py-1 bg-gold/20 text-matte font-nav text-[10px] font-bold uppercase tracking-wider rounded-sm shrink-0">
                        Demo {off}% OFF
                      </span>
                    </div>
                    <p className="text-sm text-charcoal/75">{svc.description}</p>
                    <ul className="space-y-1.5">
                      {svc.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-xs text-charcoal/80">
                          <Check className="w-3.5 h-3.5 text-gold-luxury shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-4 border-t border-matte/10 flex items-center justify-between gap-3">
                      <div className="flex items-baseline gap-2">
                        <span className="font-heading font-bold text-xl text-matte">
                          {formatINR(svc.demoOfferPrice)}
                        </span>
                        <span className="text-xs line-through text-charcoal/45">
                          {formatINR(svc.demoOriginalPrice)}
                        </span>
                        <span className="text-xs text-charcoal/65">/ {svc.unit} (Demo)</span>
                      </div>
                      <a href="#printing-quote" className="btn-gold !py-2 !px-4 !text-[11px]">
                        Get Quote
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Custom Printing */}
      <section className="bg-beige py-20 border-y border-matte/5">
        <div className="container-lux">
          <Reveal className="mb-12">
            <span className="eyebrow">Custom Textile Printing</span>
            <h2 className="font-heading font-bold text-3xl text-matte mt-1.5">
              Fabric Roll Printing &amp; Bespoke Designs
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {custom.map((svc) => (
              <div
                key={svc.id}
                className="bg-white border border-matte/10 rounded-sm overflow-hidden shadow-card flex flex-col"
              >
                <img
                  src={svc.image}
                  alt={svc.title}
                  loading="lazy"
                  className="w-full aspect-[16/9] object-cover"
                />
                <div className="p-6 flex flex-col flex-1 space-y-4">
                  <h3 className="font-heading font-semibold text-xl text-matte">{svc.title}</h3>
                  <p className="text-sm text-charcoal/75">{svc.description}</p>
                  <ul className="space-y-1.5">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-charcoal/80">
                        <Check className="w-3.5 h-3.5 text-gold-luxury shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-4 border-t border-matte/10 flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-2">
                      <span className="font-heading font-bold text-xl text-matte">
                        {formatINR(svc.demoOfferPrice)}
                      </span>
                      <span className="text-xs text-charcoal/65">/ {svc.unit} (Demo)</span>
                    </div>
                    <a href="#printing-quote" className="btn-dark !py-2 !px-4 !text-[11px]">
                      Request Quote
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section id="printing-quote" className="bg-matte py-20 text-ivory scroll-mt-24">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="eyebrow">Request a Quote</span>
            <h2 className="font-heading font-bold text-3xl text-gold">
              Get Your Custom Printing Estimate
            </h2>
            <p className="text-ivory/75 text-sm leading-relaxed">
              Share fabric type, print placement, logo/artwork details, approximate quantity, and
              target date. Enquiries are routed securely to our email desk.
            </p>
          </div>
          <div className="lg:col-span-7 bg-charcoal border border-gold/25 rounded-sm p-6 sm:p-8">
            <ContactForm
              source="printing"
              dark
              defaultSubject="Textile Printing Quote Request"
            />
          </div>
        </div>
      </section>
    </>
  );
}
