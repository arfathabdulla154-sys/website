import { ArrowRight, Compass, Gem, HeartHandshake, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { Reveal } from '../components/Reveal';
import { SEO } from '../components/SEO';
import { SITE } from '../config/site';
import { useStore } from '../context/StoreContext';
import { buildBreadcrumbSchema } from '../lib/seo';

export function AboutPage() {
  const { categories } = useStore();

  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Shree Lakshmi Textiles & Cosmetics, established in 2023 in Chalai, Thiruvananthapuram across textiles, garments, printing, accessories & cosmetics."
        path="/about"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'About Us', url: '/about' },
          ]),
        ]}
      />

      {/* Hero Header */}
      <section className="bg-dark-radial text-ivory py-20 lg:py-24 border-b border-gold/25">
        <div className="container-lux max-w-4xl">
          <Breadcrumb dark items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />
          <span className="eyebrow">Established {SITE.established}</span>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-gold mt-2">
            About {SITE.name}
          </h1>
          <p className="text-ivory/75 text-base sm:text-lg mt-4 max-w-2xl">
            {SITE.tagline} — Serving individual shoppers, boutiques, institutions, and commercial
            buyers from Chalai, Thiruvananthapuram, Kerala.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-ivory py-20">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <span className="eyebrow">Who We Are</span>
            <h2 className="font-heading font-bold text-3xl text-matte">
              Textiles Heritage Meets Modern Lifestyle Retail
            </h2>
            <p className="text-charcoal/75 leading-relaxed">
              Founded in {SITE.established}, <strong className="text-matte">{SITE.name}</strong>{' '}
              operates across four integrated business areas: Textile and Garments Trading,
              Promotional Textile Printing Works, Fashion Accessories, and Cosmetics &amp; Beauty
              Products.
            </p>
            <p className="text-charcoal/75 leading-relaxed">
              Located in Mariam Plaza, Vrindavan Lane, Chalai, Thiruvananthapuram, we are committed
              to clear communication, dependable sourcing, and a refined shopping experience both
              in-store and online.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/products" className="btn-gold">
                Explore Catalogue
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-outline-dark">
                Contact Our Team
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6">
            <img
              src="/images/about.jpg"
              alt={`${SITE.name} fabrics and textiles`}
              className="w-full aspect-[4/3] object-cover rounded-sm shadow-luxury border border-gold/30"
            />
          </Reveal>
        </div>
      </section>

      {/* 4 Divisions */}
      <section className="bg-beige py-20">
        <div className="container-lux">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="eyebrow">Our Business Categories</span>
            <h2 className="font-heading font-bold text-3xl text-matte mt-2">What We Offer</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                to={cat.route}
                className="group bg-white border border-matte/10 rounded-sm overflow-hidden shadow-card hover:border-gold/70 transition-all"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="p-5">
                  <h3 className="font-heading font-semibold text-base text-matte group-hover:text-gold-luxury">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-charcoal/70 mt-2 leading-relaxed">{cat.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="bg-matte py-20 text-ivory">
        <div className="container-lux grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Compass,
              title: 'Our Vision',
              text: 'To become a trusted regional destination across textiles, garments, fashion accessories, and beauty through consistent quality and modern service.',
            },
            {
              icon: Sparkles,
              title: 'Our Mission',
              text: 'To make curated fabrics, everyday apparel, branded printing solutions, and lifestyle essentials accessible with reliable fulfilment and transparent pricing.',
            },
            {
              icon: HeartHandshake,
              title: 'Our Commitment',
              text: 'To uphold honest communication, respect every customer relationship, and continuously refine our product assortment and service standards.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="p-8 bg-white/5 border border-gold/30 rounded-sm space-y-3"
            >
              <item.icon className="w-6 h-6 text-gold" />
              <h3 className="font-heading font-semibold text-xl text-gold">{item.title}</h3>
              <p className="text-sm text-ivory/75 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Printing CTA */}
      <section className="bg-ivory py-20">
        <div className="container-lux text-center max-w-2xl mx-auto space-y-4">
          <Gem className="w-8 h-8 text-gold-luxury mx-auto" />
          <h2 className="font-heading font-bold text-3xl text-matte">
            Need Promotional Textile Printing?
          </h2>
          <p className="text-charcoal/70">
            We also deliver custom T-shirt, uniform, event, and fabric roll printing works for
            businesses across Thiruvananthapuram and Kerala.
          </p>
          <div className="pt-2">
            <Link to="/textile-printing" className="btn-gold">
              Explore Textile Printing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
