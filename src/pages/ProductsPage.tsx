import { Breadcrumb } from '../components/Breadcrumb';
import { ProductGrid } from '../components/ProductGrid';
import { SEO } from '../components/SEO';
import { buildBreadcrumbSchema } from '../lib/seo';

export function ProductsPage() {
  return (
    <>
      <SEO
        title="All Products"
        description="Browse 300+ trending products across Textiles & Fabrics, Garments, Fashion Accessories, and Cosmetics & Beauty from Shree Lakshmi Textiles & Cosmetics."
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
            Explore 300+ trending products across textiles, garments, fashion accessories, and
            cosmetics &amp; beauty with original MRP, offer prices, UPI/Cards &amp; Cash on Delivery.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-12 lg:py-16">
        <div className="container-lux space-y-6">
          <ProductGrid />
        </div>
      </section>
    </>
  );
}
