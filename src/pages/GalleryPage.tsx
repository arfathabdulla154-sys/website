import { X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { SEO } from '../components/SEO';
import { buildBreadcrumbSchema } from '../lib/seo';

interface GalleryItem {
  src: string;
  title: string;
  group: 'All' | 'Textiles' | 'Garments' | 'Accessories' | 'Cosmetics' | 'Printing';
  to: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  { src: '/images/silk.jpg', title: 'Silk Fabric Collection', group: 'Textiles', to: '/textiles-fabrics' },
  { src: '/images/cotton.jpg', title: 'Cotton Fabric Rolls', group: 'Textiles', to: '/textiles-fabrics' },
  { src: '/images/sarees.jpg', title: 'Designer Border Sarees', group: 'Textiles', to: '/textiles-fabrics' },
  { src: '/images/salwar.jpg', title: 'Salwar Kameez Sets', group: 'Textiles', to: '/textiles-fabrics' },
  { src: '/images/mens.jpg', title: "Men's Casual Shirts", group: 'Garments', to: '/garments' },
  { src: '/images/womens.jpg', title: "Women's Kurtis", group: 'Garments', to: '/garments' },
  { src: '/images/uniforms.jpg', title: 'Corporate Uniforms', group: 'Garments', to: '/garments' },
  { src: '/images/handbag.jpg', title: 'Fashion Handbags', group: 'Accessories', to: '/fashion-accessories' },
  { src: '/images/wallet.jpg', title: 'Quilted Ladies Wallets', group: 'Accessories', to: '/fashion-accessories' },
  { src: '/images/earrings.jpg', title: 'Gold & Pearl Earrings', group: 'Accessories', to: '/fashion-accessories' },
  { src: '/images/necklace.jpg', title: 'Layered Gold Necklaces', group: 'Accessories', to: '/fashion-accessories' },
  { src: '/images/bracelet.jpg', title: 'Fashion Bracelets', group: 'Accessories', to: '/fashion-accessories' },
  { src: '/images/sunglasses.jpg', title: 'Black Acetate Sunglasses', group: 'Accessories', to: '/fashion-accessories' },
  { src: '/images/lipstick.jpg', title: 'Matte Gold Lipsticks', group: 'Cosmetics', to: '/cosmetics-beauty' },
  { src: '/images/face-cream.jpg', title: 'Daily Face Cream', group: 'Cosmetics', to: '/cosmetics-beauty' },
  { src: '/images/face-wash.jpg', title: 'Gentle Facial Cleanser', group: 'Cosmetics', to: '/cosmetics-beauty' },
  { src: '/images/beauty-accessories.jpg', title: 'Beauty Accessories Kit', group: 'Cosmetics', to: '/cosmetics-beauty' },
  { src: '/images/print-tshirt.jpg', title: 'Promotional T-Shirt Printing', group: 'Printing', to: '/textile-printing' },
  { src: '/images/print-fabric.jpg', title: 'Custom Fabric Printing', group: 'Printing', to: '/textile-printing' },
  { src: '/images/print-design.jpg', title: 'Custom Textile Designs', group: 'Printing', to: '/textile-printing' },
];

const FILTERS: GalleryItem['group'][] = [
  'All',
  'Textiles',
  'Garments',
  'Accessories',
  'Cosmetics',
  'Printing',
];

export function GalleryPage() {
  const [filter, setFilter] = useState<GalleryItem['group']>('All');
  const [active, setActive] = useState<GalleryItem | null>(null);

  const items = filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.group === filter);

  return (
    <>
      <SEO
        title="Gallery"
        description="Explore photography across textiles, garments, fashion accessories, cosmetics & beauty, and promotional textile printing."
        path="/gallery"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Gallery', url: '/gallery' },
          ]),
        ]}
      />

      <section className="bg-dark-radial text-ivory py-16 lg:py-20 border-b border-gold/25">
        <div className="container-lux">
          <Breadcrumb dark items={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]} />
          <span className="eyebrow">Visual Lookbook</span>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-gold mt-2">
            Our Gallery
          </h1>
          <p className="text-ivory/75 max-w-2xl mt-3 text-sm sm:text-base">
            Filter by division and click any image to inspect closely or visit its category.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-14 lg:py-20">
        <div className="container-lux space-y-8">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-sm font-nav text-[11px] font-semibold uppercase tracking-[0.14em] border transition-colors ${
                  filter === f
                    ? 'bg-matte text-gold border-matte'
                    : 'bg-white text-charcoal border-matte/15 hover:border-gold'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {items.map((item) => (
              <div
                key={item.title}
                className="group relative aspect-[4/3] rounded-sm overflow-hidden bg-matte border border-matte/10 cursor-pointer"
                onClick={() => setActive(item)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-matte/90 via-matte/10 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  <div>
                    <p className="font-nav text-[9px] uppercase tracking-[0.18em] text-gold">
                      {item.group}
                    </p>
                    <p className="font-heading font-semibold text-sm text-ivory">{item.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[130] bg-matte/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setActive(null)}
            className="absolute top-5 right-5 p-2 text-ivory/80 hover:text-gold"
          >
            <X className="w-7 h-7" />
          </button>
          <div
            className="max-w-4xl w-full space-y-4 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={active.src}
              alt={active.title}
              className="max-h-[76vh] mx-auto rounded-sm border border-gold/30 shadow-luxury object-contain"
            />
            <div className="flex flex-wrap items-center justify-center gap-4">
              <span className="font-heading font-semibold text-ivory">{active.title}</span>
              <Link
                to={active.to}
                onClick={() => setActive(null)}
                className="btn-gold !py-2 !px-4 !text-[11px]"
              >
                Explore {active.group} →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
