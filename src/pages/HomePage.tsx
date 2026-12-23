import {
  ArrowRight,
  Award,
  Layers,
  Mail,
  MapPin,
  Phone,
  Printer,
  ShieldCheck,
  Sparkles,
  Tag,
  Truck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ContactForm } from '../components/ContactForm';
import { Hero3D } from '../components/Hero3D';
import { ProductCard } from '../components/ProductCard';
import { Reveal } from '../components/Reveal';
import { SEO } from '../components/SEO';
import { TiltCard } from '../components/TiltCard';
import { SITE } from '../config/site';
import { useStore } from '../context/StoreContext';
import { PRINTING_SERVICES } from '../data/printing';
import { trackPhoneClick } from '../lib/analytics';
import { calcDiscountPercent, formatINR } from '../lib/format';

export function HomePage() {
  const { products, categories } = useStore();

  const textiles = products.filter((p) => p.category === 'textiles-fabrics').slice(0, 4);
  const garments = products.filter((p) => p.category === 'garments').slice(0, 4);
  const accessories = products.filter((p) => p.category === 'fashion-accessories').slice(0, 4);
  const cosmetics = products.filter((p) => p.category === 'cosmetics-beauty').slice(0, 4);
  const bestSellers = [...products]
    .filter((p) => p.bestSeller)
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, 4);
  const specialOffers = [...products]
    .sort(
      (a, b) =>
        calcDiscountPercent(b.originalPrice, b.offerPrice) -
        calcDiscountPercent(a.originalPrice, a.offerPrice)
    )
    .slice(0, 4);

  const galleryShots = [
    { src: '/images/silk.jpg', label: 'Silk & Festive Fabrics', to: '/textiles-fabrics' },
    { src: '/images/handbag.jpg', label: 'Structured Handbags', to: '/fashion-accessories' },
    { src: '/images/lipstick.jpg', label: 'Velvet Lip Colours', to: '/cosmetics-beauty' },
    { src: '/images/womens.jpg', label: 'Contemporary Garments', to: '/garments' },
    { src: '/images/earrings.jpg', label: 'Gold & Pearl Earrings', to: '/fashion-accessories' },
    { src: '/images/print-tshirt.jpg', label: 'Promotional Printing', to: '/textile-printing' },
  ];

  return (
    <>
      <SEO
        title={`${SITE.name} | Quality Textiles, Fashion & Beauty`}
        description="Shree Lakshmi Textiles & Cosmetics, Chalai, Thiruvananthapuram: Textiles & Fabrics, Garments, Promotional Textile Printing, Fashion Accessories, and Cosmetics & Beauty."
        path="/"
      />

      {/* 1. Premium 3D Hero Section */}
      <Hero3D />

      {/* 2. Company Introduction */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <TiltCard maxTilt={3}>
              <div className="relative rounded-sm overflow-hidden shadow-luxury border border-gold/30">
                <img
                  src="/images/intro.jpg"
                  alt="Fine textiles and fabric rolls at Shree Lakshmi Textiles & Cosmetics"
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-matte/90 backdrop-blur-sm border border-gold/40 px-5 py-3.5 rounded-sm">
                  <p className="font-nav text-[10px] uppercase tracking-[0.2em] text-gold">
                    Established {SITE.established}
                  </p>
                  <p className="font-heading font-semibold text-sm text-ivory mt-0.5">
                    Chalai, Thiruvananthapuram, Kerala
                  </p>
                </div>
              </div>
            </TiltCard>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
            <span className="eyebrow">Welcome to {SITE.shortName}</span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-matte leading-tight">
              A Modern Destination for Textiles, Fashion &amp; Beauty
            </h2>
            <p className="text-charcoal/75 leading-relaxed">
              Founded in {SITE.established}, <strong className="text-matte">{SITE.name}</strong> brings
              together four distinct retail and trading divisions under one trusted name — fine
              fabrics and ready-made garments, custom promotional textile printing works, curated
              fashion accessories, and everyday cosmetics &amp; beauty essentials.
            </p>
            <p className="text-charcoal/75 leading-relaxed">
              Whether you are shopping for personal style or sourcing dependable bulk orders for a
              boutique, showroom, or corporate team, our focus remains clear: consistent quality,
              transparent communication, and responsive customer service.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link to="/about" className="btn-dark">
                Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/products" className="btn-outline-dark">
                Browse Catalogue
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Shop by Category */}
      <section className="bg-beige py-20 lg:py-24 border-y border-matte/5">
        <div className="container-lux">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow">Explore Our Divisions</span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-matte mt-2">
              Shop by Category
            </h2>
            <p className="text-charcoal/70 mt-3 text-sm sm:text-base">
              Four curated lifestyle categories designed for retail customers, boutiques, and
              commercial buyers.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <Reveal key={cat.slug} delay={idx * 0.06}>
                <TiltCard maxTilt={5}>
                  <Link
                    to={cat.route}
                    className="group relative block aspect-[4/5] rounded-sm overflow-hidden bg-matte border border-gold/25 shadow-luxury"
                  >
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-matte/95 via-matte/35 to-transparent" />
                    <div className="absolute top-4 left-4 px-2.5 py-1 bg-matte/80 border border-gold/45 rounded-sm font-nav text-[10px] uppercase tracking-[0.16em] text-gold-light">
                      {cat.accentLabel}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="font-nav text-[10px] uppercase tracking-[0.2em] text-gold">
                        {cat.eyebrow}
                      </p>
                      <h3 className="font-heading font-bold text-xl text-ivory mt-1 group-hover:text-gold-light transition-colors">
                        {cat.name}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 mt-3 font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                        Explore
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Textiles */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="container-lux">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <Reveal>
              <span className="eyebrow">Signature Fabrics</span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-matte mt-1.5">
                Featured Textiles
              </h2>
            </Reveal>
            <Link to="/textiles-fabrics" className="btn-outline-dark !py-2.5 !px-5">
              View All Textiles
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {textiles.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Latest Garments */}
      <section className="bg-matte py-20 lg:py-24 text-ivory">
        <div className="container-lux">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <Reveal>
              <span className="eyebrow">Ready-to-Wear Apparel</span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-gold mt-1.5">
                Latest Garments
              </h2>
            </Reveal>
            <Link to="/garments" className="btn-outline-gold !py-2.5 !px-5">
              Explore Garments
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {garments.map((p) => (
              <ProductCard key={p.id} product={p} dark />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Fashion Accessories Collection */}
      <section className="bg-beige py-20 lg:py-24">
        <div className="container-lux">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <Reveal>
              <span className="eyebrow">Refined Accents</span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-matte mt-1.5">
                Fashion Accessories Collection
              </h2>
            </Reveal>
            <Link to="/fashion-accessories" className="btn-outline-dark !py-2.5 !px-5">
              Shop Accessories
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {accessories.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Cosmetics & Beauty Collection */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="container-lux">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <Reveal>
              <span className="eyebrow">Everyday Radiance</span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-matte mt-1.5">
                Cosmetics &amp; Beauty Collection
              </h2>
            </Reveal>
            <Link to="/cosmetics-beauty" className="btn-outline-dark !py-2.5 !px-5">
              Shop Beauty
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cosmetics.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. Special Offers */}
      <section className="bg-dark-radial py-20 lg:py-24 text-ivory border-y border-gold/25">
        <div className="container-lux">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <Reveal>
              <span className="eyebrow inline-flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5" />
                Curated Value Picks
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-gold mt-1.5">
                Special Offers
              </h2>
              <p className="text-ivory/65 text-sm mt-2">
                Explore exclusive offer prices across textiles, garments, fashion accessories, and beauty.
              </p>
            </Reveal>
            <Link to="/products" className="btn-gold !py-2.5 !px-5">
              See All Offers
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialOffers.map((p) => (
              <ProductCard key={p.id} product={p} dark />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Best-Selling Products */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="container-lux">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <Reveal>
              <span className="eyebrow">Featured Selections</span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-matte mt-1.5">
                Best-Selling Products
              </h2>
            </Reveal>
            <Link to="/products" className="btn-outline-dark !py-2.5 !px-5">
              Browse All Products
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* 10. Textile Printing Services */}
      <section className="bg-matte py-20 lg:py-24 text-ivory">
        <div className="container-lux">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow inline-flex items-center gap-1.5">
              <Printer className="w-3.5 h-3.5" />
              Promotional &amp; Custom Printing
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-gold mt-2">
              Textile Printing Services
            </h2>
            <p className="text-ivory/70 mt-3 text-sm sm:text-base">
              Logo printing for corporate uniforms, promotional T-shirts, events, and custom fabric
              motif printing — quoted transparently for retail and bulk runs.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PRINTING_SERVICES.map((svc) => (
              <div
                key={svc.id}
                className="group bg-charcoal border border-gold/25 rounded-sm overflow-hidden flex flex-col hover:border-gold/65 transition-all"
              >
                <div className="aspect-[16/10] overflow-hidden bg-matte">
                  <img
                    src={svc.image}
                    alt={svc.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="font-nav text-[10px] uppercase tracking-[0.18em] text-gold">
                    {svc.division === 'promotional' ? 'Promotional Print' : 'Custom Print'}
                  </span>
                  <h3 className="font-heading font-semibold text-lg text-ivory mt-1">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-ivory/65 mt-2 flex-1">{svc.description}</p>
                  <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs text-ivory/75">
                      Offer:{' '}
                      <strong className="text-gold-light font-heading text-sm">
                        {formatINR(svc.demoOfferPrice)}/{svc.unit}
                      </strong>
                    </span>
                    <Link
                      to="/textile-printing"
                      className="font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-gold hover:text-gold-light"
                    >
                      Get Quote →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Why Choose Us */}
      <section className="bg-beige py-20 lg:py-24">
        <div className="container-lux">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow">Our Standards</span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-matte mt-2">
              Why Choose {SITE.shortName}?
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Award,
                title: 'Quality First',
                desc: 'Carefully sourced textiles, garments, accessories, and beauty items focused on dependable everyday quality.',
              },
              {
                icon: Layers,
                title: '4 Divisions Under One Roof',
                desc: 'Streamlined sourcing across fabrics, apparel, custom printing, fashion accessories, and cosmetics.',
              },
              {
                icon: ShieldCheck,
                title: 'Transparent Communication',
                desc: 'Clear pricing confirmation, direct phone and email support, and honest order handling.',
              },
              {
                icon: Truck,
                title: 'Retail & Bulk Ready',
                desc: 'Flexible quantities for individual shoppers, local boutiques, corporate teams, and event organisers.',
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="h-full bg-white border border-matte/10 rounded-sm p-7 shadow-card hover:border-gold/65 transition-colors">
                  <div className="w-11 h-11 rounded-sm bg-matte text-gold grid place-items-center mb-5">
                    <item.icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading font-semibold text-base text-matte mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-charcoal/70 leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 12. About Our Business */}
      <section className="bg-matte py-20 lg:py-24 text-ivory">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-7 space-y-5">
            <span className="eyebrow">About Our Business</span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-gold">
              Built on Trust, Service &amp; Lasting Relationships
            </h2>
            <p className="text-ivory/75 leading-relaxed">
              Operating from Chalai — one of Thiruvananthapuram’s most established commercial
              markets — {SITE.name} serves customers with a curated blend of classic textile
              trading and contemporary fashion &amp; beauty retail.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-5 bg-white/5 border border-gold/25 rounded-sm">
                <p className="font-heading font-bold text-2xl text-gold">{SITE.established}</p>
                <p className="font-nav text-[10px] uppercase tracking-[0.16em] text-ivory/70 mt-1">
                  Established
                </p>
              </div>
              <div className="p-5 bg-white/5 border border-gold/25 rounded-sm">
                <p className="font-heading font-bold text-2xl text-gold">4</p>
                <p className="font-nav text-[10px] uppercase tracking-[0.16em] text-ivory/70 mt-1">
                  Core Divisions
                </p>
              </div>
              <div className="p-5 bg-white/5 border border-gold/25 rounded-sm">
                <p className="font-heading font-bold text-2xl text-gold">{products.length}+</p>
                <p className="font-nav text-[10px] uppercase tracking-[0.16em] text-ivory/70 mt-1">
                  Catalog Items
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <img
              src="/images/about.jpg"
              alt="Shree Lakshmi Textiles & Cosmetics showroom textiles"
              loading="lazy"
              className="w-full aspect-[4/3] object-cover rounded-sm border border-gold/30 shadow-luxury"
            />
          </Reveal>
        </div>
      </section>

      {/* 13. Product Gallery */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="container-lux">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <Reveal>
              <span className="eyebrow">Visual Lookbook</span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-matte mt-1.5">
                Product Gallery
              </h2>
            </Reveal>
            <Link to="/gallery" className="btn-outline-dark !py-2.5 !px-5">
              View Full Gallery
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {galleryShots.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                className="group relative aspect-square rounded-sm overflow-hidden bg-matte"
              >
                <img
                  src={item.src}
                  alt={item.label}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-matte/85 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                <span className="absolute bottom-3 left-3 right-3 font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-light">
                  {item.label} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Shopping Promotion Banner */}
      <section className="relative py-20 bg-matte text-ivory overflow-hidden border-y border-gold/30">
        <img
          src="/images/silk.jpg"
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="container-lux relative z-10 text-center max-w-3xl mx-auto space-y-5">
          <span className="eyebrow inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Curated Online Shopping
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl text-gold-sheen">
            Elevate Your Wardrobe, Brand &amp; Beauty Shelf
          </h2>
          <p className="text-ivory/80 text-sm sm:text-base max-w-xl mx-auto">
            Browse our full catalogue across textiles, garments, fashion accessories, and beauty
            essentials — or contact us directly for bulk and promotional printing quotes.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link to="/products" className="btn-gold">
              Shop All Products
            </Link>
            <Link to="/contact" className="btn-outline-gold">
              Request Bulk Quote
            </Link>
          </div>
        </div>
      </section>

      {/* 15. Customer Enquiry Section */}
      <section className="bg-beige py-20 lg:py-24">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5 space-y-4">
            <span className="eyebrow">Customer Enquiry</span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-matte">
              Send Us a Direct Message
            </h2>
            <p className="text-charcoal/75 leading-relaxed">
              Have a question about fabric availability, wholesale garment pricing, promotional
              printing specifications, fashion accessories, or cosmetics? Submit the form and our
              team will respond promptly.
            </p>
            <div className="pt-4 space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-luxury shrink-0" />
                <a
                  href={SITE.phoneHref}
                  onClick={() => trackPhoneClick()}
                  className="font-semibold text-matte hover:text-gold-luxury"
                >
                  {SITE.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-luxury shrink-0" />
                <a
                  href={SITE.emailHref}
                  className="font-medium text-matte hover:text-gold-luxury break-all"
                >
                  {SITE.email}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7 bg-white border border-matte/10 rounded-sm p-6 sm:p-8 shadow-card">
            <ContactForm source="home" />
          </Reveal>
        </div>
      </section>

      {/* 16. Contact Information & Map */}
      <section className="bg-ivory py-20 lg:py-24">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 bg-matte text-ivory rounded-sm p-8 sm:p-10 border border-gold/30 flex flex-col justify-center space-y-6">
            <div>
              <span className="eyebrow">Visit Our Store</span>
              <h2 className="font-heading font-bold text-2xl sm:text-3xl text-gold mt-1.5">
                {SITE.name}
              </h2>
            </div>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <p className="text-ivory/80 leading-relaxed">{SITE.address}</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <a
                  href={SITE.phoneHref}
                  onClick={() => trackPhoneClick()}
                  className="text-ivory font-medium hover:text-gold"
                >
                  {SITE.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <a href={SITE.emailHref} className="text-ivory/85 hover:text-gold break-all">
                  {SITE.email}
                </a>
              </div>
            </div>
            <div className="pt-2">
              <a
                href={SITE.mapsLinkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold !py-3"
              >
                Open in Google Maps
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 min-h-[340px] rounded-sm overflow-hidden border border-matte/15 shadow-card">
            <iframe
              title={`${SITE.name} location map`}
              src={SITE.mapsEmbedUrl}
              loading="lazy"
              className="w-full h-full min-h-[340px] border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
