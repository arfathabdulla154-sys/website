import { AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { ProductGrid } from '../components/ProductGrid';
import { SEO } from '../components/SEO';
import { buildBreadcrumbSchema } from '../lib/seo';

export function ProductsPage() {
  return (
    <>
      <SEO
        title="All Products"
        description="Browse Textiles & Fabrics, Garments, Fashion Accessories, and Cosmetics & Beauty from Shree Lakshmi Textiles & Cosmetics."
        path="/products"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'All Products', url: '/products' },
          ]),
        ]}
      />

      <section className="bg-dark-radial text-ivory py-16 lg:py-20 border-b border-gold/25">
        <div className="container-lux">
          <Breadcrumb dark items={[{ label: 'Home', to: '/' }, { label: 'All Products' }]} />
          <span className="eyebrow">Full E-Commerce Catalogue</span>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-gold mt-2">
            All Products
          </h1>
          <p className="text-ivory/75 max-w-2xl mt-3 text-sm sm:text-base">
            Filter by category, price, or keywords across our textiles, garments, fashion
            accessories, and cosmetics &amp; beauty collections.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-12 lg:py-16">
        <div className="container-lux space-y-6">
          <div className="flex items-start gap-3 px-4 py-3.5 rounded-sm border border-gold/50 bg-gold/10 text-sm text-matte">
            <AlertTriangle className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
            <p>
              <strong>Development Notice:</strong> All prices currently displayed are clearly
              labelled <strong>DEMO prices</strong>. The business owner can update every price,
              offer price, stock quantity, and product photo inside the{' '}
              <Link to="/admin" className="underline font-semibold hover:text-gold-dark">
                Admin Dashboard
              </Link>{' '}
              before launch.
            </p>
          </div>
          <ProductGrid />
        </div>
      </section>
    </>
  );
}
