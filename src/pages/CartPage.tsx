import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { SEO } from '../components/SEO';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../lib/format';

export function CartPage() {
  const {
    cart,
    products,
    cartOriginalTotal,
    cartSubtotal,
    cartDiscountTotal,
    shippingFee,
    cartTotal,
    settings,
    updateCartQty,
    removeFromCart,
    clearCart,
  } = useStore();

  const lines = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { item, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const remainingForFreeShip = Math.max(0, settings.freeShippingThreshold - cartSubtotal);

  return (
    <>
      <SEO
        title="Shopping Cart"
        description="Review items in your shopping cart at Shree Lakshmi Textiles & Cosmetics."
        path="/cart"
        noIndex
      />

      <section className="bg-dark-radial text-ivory py-14 border-b border-gold/25">
        <div className="container-lux">
          <Breadcrumb dark items={[{ label: 'Home', to: '/' }, { label: 'Shopping Cart' }]} />
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-gold mt-1">
            Shopping Cart
          </h1>
        </div>
      </section>

      <section className="bg-ivory py-12 lg:py-16 min-h-[55vh]">
        <div className="container-lux">
          {lines.length === 0 ? (
            <div className="max-w-lg mx-auto text-center py-16 px-6 bg-white border border-matte/10 rounded-sm shadow-card space-y-4">
              <div className="w-14 h-14 rounded-full bg-beige text-gold-dark grid place-items-center mx-auto">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h2 className="font-heading font-bold text-2xl text-matte">Your cart is empty</h2>
              <p className="text-sm text-charcoal/70">
                Explore our textiles, garments, fashion accessories, and cosmetics &amp; beauty
                collection to add products.
              </p>
              <Link to="/products" className="btn-gold">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Items List */}
              <div className="lg:col-span-8 space-y-4">
                {remainingForFreeShip > 0 ? (
                  <div className="px-4 py-3 bg-beige border border-gold/35 rounded-sm text-xs sm:text-sm text-matte">
                    Add <strong>{formatINR(remainingForFreeShip)}</strong> more (demo subtotal) to
                    qualify for complimentary standard shipping.
                  </div>
                ) : (
                  <div className="px-4 py-3 bg-emerald-50 border border-emerald-200 rounded-sm text-xs sm:text-sm text-emerald-800">
                    Your order qualifies for free standard shipping (demo threshold).
                  </div>
                )}

                {lines.map(({ item, product }) => (
                  <div
                    key={product.id}
                    className="flex flex-col sm:flex-row gap-4 p-4 bg-white border border-matte/10 rounded-sm shadow-card"
                  >
                    <Link
                      to={`/products/${product.slug}`}
                      className="w-full sm:w-28 h-28 shrink-0 rounded-sm overflow-hidden bg-beige"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 flex flex-col justify-between gap-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <Link
                            to={`/products/${product.slug}`}
                            className="font-heading font-semibold text-base text-matte hover:text-gold-luxury"
                          >
                            {product.name}
                          </Link>
                          <p className="text-xs text-charcoal/60 mt-0.5">
                            {formatINR(product.offerPrice)} / {product.unit}
                            {product.originalPrice > product.offerPrice && (
                              <span className="ml-2 line-through text-charcoal/40">
                                {formatINR(product.originalPrice)}
                              </span>
                            )}
                          </p>
                          <span className="inline-block mt-1 px-1.5 py-0.5 text-[10px] font-nav uppercase bg-gold/20 text-matte rounded-sm">
                            Demo Price
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="p-1.5 text-charcoal/45 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div className="inline-flex items-center border border-matte/15 rounded-sm">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => updateCartQty(product.id, item.quantity - 1)}
                            className="p-2 hover:text-gold-luxury"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-10 text-center font-heading font-semibold text-sm">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => updateCartQty(product.id, item.quantity + 1)}
                            className="p-2 hover:text-gold-luxury"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="font-heading font-bold text-base text-matte">
                          {formatINR(product.offerPrice * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <Link
                    to="/products"
                    className="font-nav text-xs font-semibold uppercase tracking-[0.14em] text-matte hover:text-gold-luxury"
                  >
                    ← Continue Shopping
                  </Link>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs text-charcoal/55 hover:text-red-600 underline underline-offset-4"
                  >
                    Clear Cart
                  </button>
                </div>
              </div>

              {/* Summary Card */}
              <aside className="lg:col-span-4 bg-white border border-gold/40 rounded-sm p-6 shadow-luxury space-y-5 sticky top-28">
                <h2 className="font-heading font-bold text-xl text-matte">Order Summary</h2>
                <div className="space-y-3 text-sm border-b border-matte/10 pb-4">
                  <div className="flex justify-between text-charcoal/75">
                    <span>Original MRP Total</span>
                    <span>{formatINR(cartOriginalTotal)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Discount Savings</span>
                    <span>− {formatINR(cartDiscountTotal)}</span>
                  </div>
                  <div className="flex justify-between text-charcoal/85">
                    <span>Subtotal</span>
                    <span>{formatINR(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-charcoal/75">
                    <span>Shipping (Demo)</span>
                    <span>{shippingFee === 0 ? 'Free' : formatINR(shippingFee)}</span>
                  </div>
                </div>
                <div className="flex justify-between items-baseline">
                  <span className="font-heading font-semibold text-base text-matte">Total</span>
                  <span className="font-heading font-bold text-2xl text-matte">
                    {formatINR(cartTotal)}
                  </span>
                </div>
                <p className="text-[11px] text-charcoal/60 leading-relaxed">
                  Prices shown are DEMO rates. Final taxes &amp; shipping are confirmed before live
                  payment capture.
                </p>
                <Link to="/checkout" className="btn-gold w-full">
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
