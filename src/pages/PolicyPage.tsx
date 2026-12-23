import { AlertTriangle } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { SEO } from '../components/SEO';
import { SITE } from '../config/site';
import { buildBreadcrumbSchema } from '../lib/seo';

export type PolicyKey = 'privacy' | 'terms' | 'shipping' | 'returns';

const POLICY_CONTENT: Record<
  PolicyKey,
  { title: string; path: string; summary: string; sections: Array<{ heading: string; body: string }> }
> = {
  privacy: {
    title: 'Privacy Policy',
    path: '/privacy-policy',
    summary: `Editable Privacy Policy template for ${SITE.name}. Review and confirm with legal counsel before launch.`,
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'When you submit an enquiry or place an order, we may collect your name, phone number, email address, and delivery address solely to respond to requests and fulfil orders. Payment card details are never collected or stored on this website.',
      },
      {
        heading: '2. How We Use Information',
        body: 'Contact information is used to process orders, coordinate deliveries, answer enquiries, and improve website performance. Confirm whether analytics cookies (Google Analytics 4 / Tag Manager) are enabled and update consent disclosures accordingly before launch.',
      },
      {
        heading: '3. Third-Party Services',
        body: 'When configured, payments are handled by an external PCI-compliant payment processor (such as Razorpay) and email enquiries are routed via a server-side email API. Each provider processes data under its own privacy terms.',
      },
      {
        heading: '4. Contact for Privacy Requests',
        body: `For data correction or deletion requests, please email ${SITE.email} or write to ${SITE.address}.`,
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    path: '/terms-conditions',
    summary: `Editable Terms & Conditions template for ${SITE.name}. Owner confirmation required prior to live sales.`,
    sections: [
      {
        heading: '1. Pricing & Availability',
        body: 'Development demo prices shown prior to launch are illustrative only. Once live, prices, applicable GST/taxes, and product availability remain subject to confirmation by the business owner before order dispatch.',
      },
      {
        heading: '2. Product Imagery & Descriptions',
        body: 'Colours and textures across fabrics, garments, accessories, and cosmetics may vary slightly depending on screen calibration and dye lots. Owner should confirm exact product descriptions and brand specifications before launch.',
      },
      {
        heading: '3. Orders & Payment',
        body: 'Orders placed online are accepted subject to stock availability and successful payment verification through the configured payment gateway. Cash on Delivery is only offered when explicitly enabled by the business owner.',
      },
      {
        heading: '4. Governing Law & Contact',
        body: `Confirm jurisdiction clauses with legal counsel (business located in Thiruvananthapuram, Kerala, India). Contact: ${SITE.email} · ${SITE.phoneDisplay}.`,
      },
    ],
  },
  shipping: {
    title: 'Shipping & Delivery Policy',
    path: '/shipping-delivery-policy',
    summary: `Editable Shipping & Delivery Policy template for ${SITE.name}. Replace bracketed timelines with confirmed store terms.`,
    sections: [
      {
        heading: '1. Serviceable Locations',
        body: '[OWNER CONFIRMATION REQUIRED: Specify whether shipping covers Thiruvananthapuram local delivery, Kerala, or Pan-India courier delivery.]',
      },
      {
        heading: '2. Dispatch & Delivery Timelines',
        body: '[OWNER CONFIRMATION REQUIRED: Define standard dispatch windows, e.g., X–Y business days for ready stock, and separate timelines for custom/promotional textile printing orders.]',
      },
      {
        heading: '3. Shipping Charges',
        body: '[OWNER CONFIRMATION REQUIRED: Confirm flat shipping fees, weight-based bulk fabric roll freight charges, and any free-shipping threshold.]',
      },
      {
        heading: '4. Showroom Pickup',
        body: `Orders may be collected from ${SITE.address} once pickup readiness is confirmed by phone or email.`,
      },
    ],
  },
  returns: {
    title: 'Return & Refund Policy',
    path: '/return-refund-policy',
    summary: `Editable Return & Refund Policy template for ${SITE.name}. Owner confirmation required before launch.`,
    sections: [
      {
        heading: '1. Eligibility for Returns',
        body: '[OWNER CONFIRMATION REQUIRED: Specify eligible return windows, unused/unwashed condition rules, and original packaging requirements.]',
      },
      {
        heading: '2. Non-Returnable Categories',
        body: '[OWNER CONFIRMATION REQUIRED: Typically cut fabric lengths, custom-printed promotional textiles, and opened cosmetics/beauty items are non-returnable for hygiene and customization reasons. Confirm your exact policy.]',
      },
      {
        heading: '3. Damaged or Incorrect Items',
        body: `Please contact us at ${SITE.email} or ${SITE.phoneDisplay} with your order number and clear photographs within [X days — confirm] of delivery.`,
      },
      {
        heading: '4. Refund Processing',
        body: '[OWNER CONFIRMATION REQUIRED: Specify refund method (original payment method / store credit / exchange) and expected processing duration.]',
      },
    ],
  },
};

export function PolicyPage({ policyKey }: { policyKey: PolicyKey }) {
  const data = POLICY_CONTENT[policyKey];

  return (
    <>
      <SEO
        title={data.title}
        description={data.summary}
        path={data.path}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: data.title, url: data.path },
          ]),
        ]}
      />

      <section className="bg-dark-radial text-ivory py-14 border-b border-gold/25">
        <div className="container-lux max-w-4xl">
          <Breadcrumb dark items={[{ label: 'Home', to: '/' }, { label: data.title }]} />
          <span className="eyebrow">Legal &amp; Policy Template</span>
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-gold mt-1">
            {data.title}
          </h1>
        </div>
      </section>

      <section className="bg-ivory py-14 lg:py-20">
        <div className="container-lux max-w-4xl space-y-6">
          <div className="flex items-start gap-3 p-4 rounded-sm bg-amber-50 border border-amber-300 text-sm text-amber-900">
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-700" />
            <div>
              <strong>Owner Confirmation Required:</strong> This is an editable policy template
              prepared during development. Review, customize all bracketed clauses, and obtain legal
              approval before accepting live online orders.
            </div>
          </div>

          <div className="bg-white border border-matte/10 rounded-sm p-7 sm:p-10 shadow-card space-y-7">
            <p className="text-sm text-charcoal/70 leading-relaxed">{data.summary}</p>
            {data.sections.map((section) => (
              <div key={section.heading} className="space-y-2">
                <h2 className="font-heading font-semibold text-lg text-matte">
                  {section.heading}
                </h2>
                <p className="text-sm text-charcoal/75 leading-relaxed">{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
