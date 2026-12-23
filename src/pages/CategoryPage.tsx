import { AlertTriangle } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { ProductGrid } from '../components/ProductGrid';
import { SEO } from '../components/SEO';
import { useStore } from '../context/StoreContext';
import { buildBreadcrumbSchema } from '../lib/seo';
import { CategorySlug } from '../types';

export function CategoryPage({ categorySlug }: { categorySlug: CategorySlug }) {
  const { categories } = useStore();
  const category = categories.find((c) => c.slug === categorySlug);

  if (!category) return null;

  return (
    <>
      <SEO
        title={category.name}
        description={category.description}
        path={category.route}
        image={category.image}
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Products', url: '/products' },
            { name: category.name, url: category.route },
          ]),
        ]}
      />

      <section className="relative bg-matte text-ivory py-16 lg:py-24 overflow-hidden border-b border-gold/25">
        <img
          src={category.image}
          alt={category.name}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-matte/95 via-matte/80 to-matte/55" />
        <div className="container-lux relative z-10">
          <Breadcrumb
            dark
            items={[
              { label: 'Home', to: '/' },
              { label: 'Products', to: '/products' },
              { label: category.name },
            ]}
          />
          <span className="eyebrow">{category.eyebrow}</span>
          <h1 className="font-heading font-bold text-3xl sm:text-5xl text-gold mt-2">
            {category.name}
          </h1>
          <p className="text-ivory/80 max-w-2xl mt-4 text-sm sm:text-base leading-relaxed">
            {category.description}
          </p>
        </div>
      </section>

      <section className="bg-ivory py-12 lg:py-16">
        <div className="container-lux space-y-6">
          <div className="flex items-start gap-3 px-4 py-3 rounded-sm border border-gold/45 bg-gold/10 text-xs sm:text-sm text-matte">
            <AlertTriangle className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
            <span>
              <strong>DEMO Pricing:</strong> Prices shown below are sample development prices and
              must be confirmed before live checkout.
            </span>
          </div>
          <ProductGrid lockedCategory={categorySlug} showCategoryFilter={false} />
        </div>
      </section>
    </>
  );
}
