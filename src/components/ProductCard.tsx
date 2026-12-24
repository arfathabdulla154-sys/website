import { ShoppingBag, Zap } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { calcDiscountPercent, formatINR } from '../lib/format';
import { Product } from '../types';
import { TiltCard } from './TiltCard';

const CATEGORY_LABELS: Record<Product['category'], string> = {
  'textiles-fabrics': 'Textiles & Fabrics',
  garments: 'Garments',
  'fashion-accessories': 'Fashion Accessories',
  'cosmetics-beauty': 'Cosmetics & Beauty',
};

export function ProductCard({ product, dark = false }: { product: Product; dark?: boolean }) {
  const { addToCart } = useStore();
  const navigate = useNavigate();
  const discount = calcDiscountPercent(product.originalPrice, product.offerPrice);
  const outOfStock = product.availability === 'out_of_stock';

  const handleBuyNow = () => {
    if (outOfStock) return;
    addToCart(product.id, 1);
    navigate('/checkout#payment');
  };

  return (
    <TiltCard maxTilt={4} className="h-full">
      <article
        className={`h-full flex flex-col rounded-sm overflow-hidden border transition-all duration-300 hover:shadow-luxury ${
          dark
            ? 'bg-charcoal/90 border-gold/25 text-ivory hover:border-gold/60'
            : 'bg-white border-matte/10 text-charcoal hover:border-gold/65 shadow-card'
        }`}
      >
        {/* Product Image */}
        <Link
          to={`/products/${product.slug}`}
          className="relative block aspect-[4/3] overflow-hidden bg-beige group"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
            {discount > 0 && (
              <span className="px-2 py-0.5 text-[10px] font-nav font-bold uppercase tracking-wider bg-matte text-gold border border-gold/40 rounded-sm">
                {discount}% OFF
              </span>
            )}
          </div>
          {product.availability === 'low_stock' && (
            <span className="absolute bottom-3 left-3 px-2 py-0.5 text-[10px] font-nav font-semibold uppercase tracking-wider bg-amber-900/90 text-amber-100 rounded-sm">
              Low Stock
            </span>
          )}
          {outOfStock && (
            <span className="absolute inset-0 bg-matte/60 grid place-items-center font-nav text-xs font-semibold uppercase tracking-[0.2em] text-ivory">
              Out of Stock
            </span>
          )}
        </Link>

        {/* Details */}
        <div className="flex-1 flex flex-col p-5">
          <p className="font-nav text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-luxury">
            {CATEGORY_LABELS[product.category]}
          </p>
          <Link to={`/products/${product.slug}`}>
            <h3
              className={`font-heading font-semibold text-base mt-1 line-clamp-1 transition-colors ${
                dark ? 'text-ivory hover:text-gold' : 'text-matte hover:text-gold-luxury'
              }`}
            >
              {product.name}
            </h3>
          </Link>
          <p
            className={`text-xs leading-relaxed mt-1.5 line-clamp-2 ${
              dark ? 'text-ivory/65' : 'text-charcoal/70'
            }`}
          >
            {product.description}
          </p>

          {/* Pricing Block */}
          <div className="mt-auto pt-4">
            <div
              className={`px-3 py-2 rounded-sm border mb-3.5 ${
                dark
                  ? 'bg-gold/10 border-gold/25'
                  : 'bg-beige/70 border-gold/30'
              }`}
            >
              <div className="flex items-baseline flex-wrap gap-2">
                <span
                  className={`font-heading font-bold text-lg ${
                    dark ? 'text-gold-light' : 'text-matte'
                  }`}
                >
                  {formatINR(product.offerPrice)}
                </span>
                {product.originalPrice > product.offerPrice && (
                  <span
                    className={`text-xs line-through ${
                      dark ? 'text-ivory/45' : 'text-charcoal/45'
                    }`}
                  >
                    {formatINR(product.originalPrice)}
                  </span>
                )}
                <span
                  className={`text-[11px] font-nav ${
                    dark ? 'text-ivory/65' : 'text-charcoal/60'
                  }`}
                >
                  / {product.unit}
                </span>
              </div>
              <p
                className={`text-[10px] font-nav uppercase tracking-[0.12em] mt-0.5 ${
                  dark ? 'text-gold/80' : 'text-gold-dark'
                }`}
              >
                Offer Price · MRP {formatINR(product.originalPrice)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={outOfStock}
                onClick={() => addToCart(product.id, 1)}
                className="btn-gold !px-2.5 !py-2.5 !text-[10px] sm:!text-[11px] disabled:opacity-45 disabled:pointer-events-none"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Add
              </button>
              <button
                type="button"
                disabled={outOfStock}
                onClick={handleBuyNow}
                className={`${
                  dark ? 'btn-outline-gold' : 'btn-dark'
                } !px-2.5 !py-2.5 !text-[10px] sm:!text-[11px] disabled:opacity-45 disabled:pointer-events-none`}
              >
                <Zap className="w-3.5 h-3.5" />
                Purchase
              </button>
            </div>
          </div>
        </div>
      </article>
    </TiltCard>
  );
}
