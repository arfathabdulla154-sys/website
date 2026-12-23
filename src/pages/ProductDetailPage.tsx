import {
  AlertTriangle,
  Check,
  Mail,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { ProductCard } from '../components/ProductCard';
import { SEO } from '../components/SEO';
import { SITE } from '../config/site';
import { useStore } from '../context/StoreContext';
import { trackPhoneClick, trackViewItem } from '../lib/analytics';
import { calcDiscountPercent, formatINR } from '../lib/format';
import { buildBreadcrumbSchema, buildProductSchema } from '../lib/seo';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { products, categories, addToCart } = useStore();
  const [qty, setQty] = useState(1);
  const navigate = useNavigate();

  const product = products.find((p) => p.slug === slug);

  useEffect(() => {
    setQty(1);
    if (product) trackViewItem(product);
  }, [product]);

  if (!product) {
    return (
      <section className="bg-ivory py-24 text-center">
        <SEO title="Product Not Found" description="Requested product could not be found." path={`/products/${slug || ''}`} noIndex />
        <div className="container-lux space-y-4">
          <h1 className="font-heading font-bold text-3xl text-matte">Product Not Found</h1>
          <p className="text-charcoal/70">
            This product may have been removed or renamed in the Admin Dashboard.
          </p>
          <Link to="/products" className="btn-gold">
            Browse All Products
          </Link>
        </div>
      </section>
    );
  }

  const category = categories.find((c) => c.slug === product.category);
  const discount = calcDiscountPercent(product.originalPrice, product.offerPrice);
  const outOfStock = product.availability === 'out_of_stock';
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleBuyNow = () => {
    if (outOfStock) return;
    addToCart(product.id, qty);
    navigate('/checkout');
  };

  return (
    <>
      <SEO
        title={product.name}
        description={product.description}
        path={`/products/${product.slug}`}
        image={product.image}
        schemas={[
          buildProductSchema(product),
          buildBreadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: category?.name || 'Products', url: category?.route || '/products' },
            { name: product.name, url: `/products/${product.slug}` },
          ]),
        ]}
      />

      <section className="bg-ivory py-10 lg:py-16">
        <div className="container-lux">
          <Breadcrumb
            items={[
              { label: 'Home', to: '/' },
              { label: category?.name || 'Products', to: category?.route || '/products' },
              { label: product.name },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mt-4">
            {/* Image */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-sm overflow-hidden bg-beige border border-matte/10 shadow-luxury">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {discount > 0 && (
                  <span className="absolute top-4 left-4 px-3 py-1 bg-matte text-gold border border-gold/45 font-nav text-xs font-bold uppercase tracking-wider rounded-sm">
                    {discount}% OFF
                  </span>
                )}
              </div>
              {product.isDemoImage && (
                <p className="text-xs text-charcoal/55 mt-2">
                  Note: Placeholder sample photo shown during development — replaceable via Admin.
                </p>
              )}
            </div>

            {/* Info */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="eyebrow">{category?.name || 'Catalogue'}</span>
                  <span className="text-[11px] font-nav text-charcoal/50">SKU: {product.sku}</span>
                </div>
                <h1 className="font-heading font-bold text-3xl sm:text-4xl text-matte mt-2">
                  {product.name}
                </h1>
              </div>

              {/* Price Box */}
              <div className="p-5 bg-white border border-gold/45 rounded-sm shadow-card space-y-2">
                <div className="flex items-baseline flex-wrap gap-3">
                  <span className="font-heading font-bold text-3xl text-matte">
                    {formatINR(product.offerPrice)}
                  </span>
                  {product.originalPrice > product.offerPrice && (
                    <span className="text-lg line-through text-charcoal/45">
                      {formatINR(product.originalPrice)}
                    </span>
                  )}
                  <span className="text-sm font-nav text-charcoal/65">/ {product.unit}</span>
                  {discount > 0 && (
                    <span className="ml-auto px-2.5 py-1 bg-matte text-gold font-nav text-xs font-bold uppercase tracking-wider rounded-sm">
                      Save {discount}%
                    </span>
                  )}
                </div>
                {product.isDemoPrice && (
                  <p className="flex items-center gap-1.5 text-xs text-amber-800 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-sm">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      <strong>DEMO Price</strong> for development — editable in Admin Dashboard before launch.
                    </span>
                  </p>
                )}
              </div>

              <p className="text-charcoal/75 leading-relaxed">{product.description}</p>

              {/* Highlights */}
              {product.highlights.length > 0 && (
                <ul className="space-y-2">
                  {product.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2.5 text-sm text-charcoal/85">
                      <Check className="w-4 h-4 text-gold-luxury shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Availability */}
              <div className="flex items-center gap-2 text-sm">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    outOfStock
                      ? 'bg-red-500'
                      : product.availability === 'low_stock'
                        ? 'bg-amber-500'
                        : 'bg-emerald-600'
                  }`}
                />
                <span className="font-medium text-matte">
                  {outOfStock
                    ? 'Out of Stock'
                    : product.availability === 'low_stock'
                      ? `Low Stock (${product.stock} remaining)`
                      : `In Stock (${product.stock} available)`}
                </span>
              </div>

              {/* Quantity & Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <div className="inline-flex items-center border border-matte/20 rounded-sm bg-white">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="p-3 hover:text-gold-luxury"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center font-heading font-semibold text-sm">{qty}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}
                    className="p-3 hover:text-gold-luxury"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={() => addToCart(product.id, qty)}
                  className="btn-gold flex-1 min-w-[150px] disabled:opacity-45"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </button>
                <button
                  type="button"
                  disabled={outOfStock}
                  onClick={handleBuyNow}
                  className="btn-dark flex-1 min-w-[150px] disabled:opacity-45"
                >
                  <Zap className="w-4 h-4" />
                  Buy Now
                </button>
              </div>

              {/* Direct Support */}
              <div className="pt-5 border-t border-matte/10 space-y-2 text-xs text-charcoal/70">
                <p className="flex items-center gap-2 font-medium text-matte">
                  <ShieldCheck className="w-4 h-4 text-gold-luxury" />
                  Need bulk or custom sizing assistance?
                </p>
                <div className="flex flex-wrap gap-5 pt-1">
                  <a
                    href={SITE.phoneHref}
                    onClick={() => trackPhoneClick()}
                    className="inline-flex items-center gap-1.5 hover:text-gold-luxury"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {SITE.phoneDisplay}
                  </a>
                  <a href={SITE.emailHref} className="inline-flex items-center gap-1.5 hover:text-gold-luxury">
                    <Mail className="w-3.5 h-3.5" />
                    {SITE.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="bg-beige py-16 lg:py-20 border-t border-matte/5">
          <div className="container-lux">
            <div className="flex items-end justify-between gap-4 mb-8">
              <div>
                <span className="eyebrow">You May Also Like</span>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-matte mt-1">
                  Related Products
                </h2>
              </div>
              {category && (
                <Link to={category.route} className="font-nav text-xs font-semibold uppercase tracking-[0.14em] text-gold-luxury hover:text-matte">
                  View All →
                </Link>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
