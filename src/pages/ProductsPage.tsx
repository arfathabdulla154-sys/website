import { Breadcrumb } from '../components/Breadcrumb';
import { ProductGrid } from '../components/ProductGrid';
import { SEO } from '../components/SEO';
import { buildBreadcrumbSchema } from '../lib/seo';

export function ProductsPage() {
  return (
    <>
      <SEO
        title="All Products"
        description="Browse 53 distinct products across Textiles, Gents & Ladies Garments, Italian-style suits, hoodies, bags, jewelry, and cosmetics — each with a unique studio photograph."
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
            Explore 53 distinct products — each featuring its own unique studio photograph with
            zero repeated images across Textiles, Garments, Bags, Jewelry &amp; Cosmetics.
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
