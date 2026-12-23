import { AlertCircle, CheckCircle2, CreditCard, Lock, ShieldCheck, Truck } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { SEO } from '../components/SEO';
import { SITE } from '../config/site';
import { useStore } from '../context/StoreContext';
import { trackBeginCheckout, trackPurchase } from '../lib/analytics';
import { createServerOrder, verifyRazorpayPayment } from '../lib/api';
import { formatINR, makeId } from '../lib/format';
import { CustomerDetails, Order, PaymentMethod } from '../types';

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export function CheckoutPage() {
  const {
    cart,
    cartCount,
    products,
    cartSubtotal,
    cartDiscountTotal,
    shippingFee,
    cartTotal,
    settings,
    recordOrder,
    clearCart,
    pushToast,
  } = useStore();

  const [customer, setCustomer] = useState<CustomerDetails>({
    fullName: '',
    phone: '',
    email: '',
    addressLine1: '',
    addressLine2: '',
    city: 'Thiruvananthapuram',
    state: 'Kerala',
    pincode: '',
    notes: '',
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('razorpay_test');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (cartCount > 0) {
      trackBeginCheckout(cartTotal, cartCount);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lines = cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { item, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const handleField = (key: keyof CustomerDetails, value: string) => {
    setCustomer((prev) => ({ ...prev, [key]: value }));
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (lines.length === 0) {
      setError('Your cart is empty.');
      return;
    }
    if (customer.fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[+\d][\d\s-]{7,16}$/.test(customer.phone.trim())) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (customer.addressLine1.trim().length < 5) {
      setError('Please enter a complete delivery street address.');
      return;
    }
    if (!/^\d{6}$/.test(customer.pincode.trim())) {
      setError('Please enter a valid 6-digit Indian PIN code.');
      return;
    }

    setSubmitting(true);

    const orderItems = lines.map(({ item, product }) => ({
      productId: product.id,
      name: product.name,
      image: product.image,
      unitPrice: product.offerPrice,
      originalPrice: product.originalPrice,
      quantity: item.quantity,
      unit: product.unit,
    }));

    const orderId = makeId('ORD');
    const orderNumber = `SLTC-${new Date().getFullYear()}-${orderId.slice(-5)}`;

    // Try server-side order creation (Cloudflare Pages Function /api/orders)
    const serverRes = await createServerOrder({
      customer,
      items: lines.map(({ item }) => ({ productId: item.productId, quantity: item.quantity })),
      paymentMethod,
    });

    // If Razorpay Test Mode key + script are configured on live server
    if (
      paymentMethod === 'razorpay_test' &&
      serverRes.ok &&
      serverRes.data?.razorpayOrderId &&
      (serverRes.data.razorpayKeyId || SITE.integrations.razorpayKeyId) &&
      window.Razorpay
    ) {
      const rzp = new window.Razorpay({
        key: serverRes.data.razorpayKeyId || SITE.integrations.razorpayKeyId,
        amount: cartTotal * 100,
        currency: 'INR',
        name: SITE.name,
        description: `Order ${orderNumber}`,
        order_id: serverRes.data.razorpayOrderId,
        prefill: {
          name: customer.fullName,
          email: customer.email,
          contact: customer.phone,
        },
        theme: { color: '#D6B56D' },
        handler: async (resp: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          const verify = await verifyRazorpayPayment({
            orderId,
            ...resp,
          });
          const finalized: Order = {
            id: orderId,
            orderNumber,
            createdAt: new Date().toISOString(),
            customer,
            items: orderItems,
            subtotal: cartSubtotal,
            discountTotal: cartDiscountTotal,
            shippingFee,
            totalAmount: cartTotal,
            paymentMethod,
            paymentStatus: verify.ok ? 'paid' : 'pending',
            razorpayOrderId: resp.razorpay_order_id,
            razorpayPaymentId: resp.razorpay_payment_id,
            status: verify.ok ? 'paid' : 'pending_payment',
            isDemoOrder: true,
          };
          recordOrder(finalized);
          trackPurchase(finalized);
          clearCart();
          setCompletedOrder(finalized);
          setSubmitting(false);
        },
        modal: {
          ondismiss: () => {
            setError('Payment window closed. Order remains pending until payment is completed.');
            setSubmitting(false);
          },
        },
      });
      rzp.open();
      return;
    }

    // Safe development / pending-payment architecture fallback (never collects card numbers!)
    const demoOrder: Order = {
      id: orderId,
      orderNumber,
      createdAt: new Date().toISOString(),
      customer,
      items: orderItems,
      subtotal: cartSubtotal,
      discountTotal: cartDiscountTotal,
      shippingFee,
      totalAmount: cartTotal,
      paymentMethod,
      paymentStatus: 'pending',
      status: paymentMethod === 'cod' ? 'processing' : 'pending_payment',
      isDemoOrder: true,
    };

    recordOrder(demoOrder);
    trackPurchase(demoOrder);
    clearCart();
    setCompletedOrder(demoOrder);
    setSubmitting(false);
    pushToast(`Demo order ${orderNumber} recorded.`);
  };

  if (completedOrder) {
    return (
      <>
        <SEO title="Order Confirmation" description="Your order confirmation." path="/checkout" noIndex />
        <section className="bg-ivory py-16 lg:py-24">
          <div className="container-lux max-w-2xl bg-white border border-gold/45 rounded-sm p-8 sm:p-10 shadow-luxury text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 grid place-items-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <span className="eyebrow">
              {completedOrder.paymentMethod === 'cod' ? 'Order Confirmed (Demo COD)' : 'Order Recorded — Payment Pending (Demo)'}
            </span>
            <h1 className="font-heading font-bold text-3xl text-matte">
              Thank You, {completedOrder.customer.fullName}!
            </h1>
            <p className="text-sm text-charcoal/75">
              Order Number:{' '}
              <strong className="text-matte font-heading">{completedOrder.orderNumber}</strong>
            </p>
            <div className="text-left bg-beige/60 border border-matte/10 rounded-sm p-5 text-sm space-y-2">
              <p>
                <strong>Total (Demo):</strong> {formatINR(completedOrder.totalAmount)}
              </p>
              <p>
                <strong>Payment Status:</strong>{' '}
                <span className="capitalize">{completedOrder.paymentStatus}</span> (
                {completedOrder.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Razorpay Test Ready'})
              </p>
              <p>
                <strong>Delivery Address:</strong> {completedOrder.customer.addressLine1},{' '}
                {completedOrder.customer.city}, {completedOrder.customer.state} –{' '}
                {completedOrder.customer.pincode}
              </p>
              {completedOrder.paymentMethod === 'razorpay_test' && (
                <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 p-2.5 rounded-sm mt-2">
                  No real payment was charged. Add <code>RAZORPAY_KEY_ID</code> and{' '}
                  <code>RAZORPAY_KEY_SECRET</code> (test mode first) in Cloudflare Pages to activate
                  live Razorpay checkout.
                </p>
              )}
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link to="/orders" className="btn-gold">
                View Order History
              </Link>
              <Link to="/products" className="btn-outline-dark">
                Continue Shopping
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SEO title="Checkout" description="Complete your order securely." path="/checkout" noIndex />

      <section className="bg-dark-radial text-ivory py-14 border-b border-gold/25">
        <div className="container-lux">
          <Breadcrumb
            dark
            items={[
              { label: 'Home', to: '/' },
              { label: 'Cart', to: '/cart' },
              { label: 'Checkout' },
            ]}
          />
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-gold mt-1">
            Secure Checkout
          </h1>
        </div>
      </section>

      <section className="bg-ivory py-12 lg:py-16">
        <div className="container-lux">
          {lines.length === 0 ? (
            <div className="text-center py-16 bg-white border border-matte/10 rounded-sm max-w-lg mx-auto space-y-4">
              <h2 className="font-heading font-bold text-2xl text-matte">Nothing to check out</h2>
              <p className="text-sm text-charcoal/70">Add products to your cart first.</p>
              <Link to="/products" className="btn-gold">
                Browse Catalogue
              </Link>
            </div>
          ) : (
            <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Customer & Delivery Details */}
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-white border border-matte/10 rounded-sm p-6 sm:p-8 shadow-card space-y-5">
                  <h2 className="font-heading font-bold text-xl text-matte">
                    1. Customer &amp; Delivery Address
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/70 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={customer.fullName}
                        onChange={(e) => handleField('fullName', e.target.value)}
                        className="input-lux"
                      />
                    </div>
                    <div>
                      <label className="block font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/70 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={customer.phone}
                        onChange={(e) => handleField('phone', e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="input-lux"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/70 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={customer.email}
                      onChange={(e) => handleField('email', e.target.value)}
                      className="input-lux"
                    />
                  </div>
                  <div>
                    <label className="block font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/70 mb-1.5">
                      Address Line 1 *
                    </label>
                    <input
                      type="text"
                      required
                      value={customer.addressLine1}
                      onChange={(e) => handleField('addressLine1', e.target.value)}
                      placeholder="House / Building / Street"
                      className="input-lux"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/70 mb-1.5">
                        City *
                      </label>
                      <input
                        type="text"
                        required
                        value={customer.city}
                        onChange={(e) => handleField('city', e.target.value)}
                        className="input-lux"
                      />
                    </div>
                    <div>
                      <label className="block font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/70 mb-1.5">
                        State *
                      </label>
                      <input
                        type="text"
                        required
                        value={customer.state}
                        onChange={(e) => handleField('state', e.target.value)}
                        className="input-lux"
                      />
                    </div>
                    <div>
                      <label className="block font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/70 mb-1.5">
                        PIN Code *
                      </label>
                      <input
                        type="text"
                        maxLength={6}
                        required
                        value={customer.pincode}
                        onChange={(e) => handleField('pincode', e.target.value.replace(/\D/g, ''))}
                        placeholder="695036"
                        className="input-lux"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-nav text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/70 mb-1.5">
                      Order Notes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={customer.notes || ''}
                      onChange={(e) => handleField('notes', e.target.value)}
                      placeholder="Size, colour preference, or delivery instructions"
                      className="input-lux"
                    />
                  </div>
                </div>

                {/* Payment Method */}
                <div className="bg-white border border-matte/10 rounded-sm p-6 sm:p-8 shadow-card space-y-4">
                  <h2 className="font-heading font-bold text-xl text-matte">
                    2. Payment Method
                  </h2>

                  <label className="flex items-start gap-3 p-4 rounded-sm border border-gold/55 bg-beige/45 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'razorpay_test'}
                      onChange={() => setPaymentMethod('razorpay_test')}
                      className="mt-1 accent-gold-dark"
                    />
                    <div className="space-y-1">
                      <span className="flex items-center gap-2 font-heading font-semibold text-sm text-matte">
                        <CreditCard className="w-4 h-4 text-gold-luxury" />
                        Online Payment — Razorpay (Test Mode Architecture)
                      </span>
                      <p className="text-xs text-charcoal/70 leading-relaxed">
                        UPI, Cards, Net Banking, Wallets via Razorpay. Card details are never
                        collected or stored on this website. Configure{' '}
                        <code>RAZORPAY_KEY_ID</code> &amp; <code>RAZORPAY_KEY_SECRET</code> before
                        going live.
                      </p>
                    </div>
                  </label>

                  {settings.codEnabled ? (
                    <label className="flex items-start gap-3 p-4 rounded-sm border border-matte/15 cursor-pointer">
                      <input
                        type="radio"
                        name="paymentMethod"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="mt-1 accent-gold-dark"
                      />
                      <div className="space-y-1">
                        <span className="flex items-center gap-2 font-heading font-semibold text-sm text-matte">
                          <Truck className="w-4 h-4 text-gold-luxury" />
                          Cash on Delivery (Enabled by Owner)
                        </span>
                        <p className="text-xs text-charcoal/70">
                          Pay upon delivery after order confirmation.
                        </p>
                      </div>
                    </label>
                  ) : (
                    <p className="text-xs text-charcoal/55 px-1">
                      Cash on Delivery (COD) is currently disabled. The business owner can enable it
                      from the Admin Dashboard settings.
                    </p>
                  )}

                  <div className="flex items-center gap-2 text-xs text-charcoal/65 pt-2">
                    <ShieldCheck className="w-4 h-4 text-gold-luxury shrink-0" />
                    <span>Zero card data touches or is saved on our frontend or backend servers.</span>
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <aside className="lg:col-span-5 bg-white border border-gold/45 rounded-sm p-6 sm:p-8 shadow-luxury space-y-5 sticky top-28">
                <h2 className="font-heading font-bold text-xl text-matte">Order Summary</h2>
                <ul className="space-y-3 max-h-72 overflow-y-auto pr-1 scroll-gold">
                  {lines.map(({ item, product }) => (
                    <li key={product.id} className="flex items-center gap-3 text-sm">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 rounded-sm object-cover shrink-0 bg-beige"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-matte truncate">{product.name}</p>
                        <p className="text-xs text-charcoal/60">
                          Qty {item.quantity} × {formatINR(product.offerPrice)}
                        </p>
                      </div>
                      <span className="font-heading font-semibold text-matte">
                        {formatINR(product.offerPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-2.5 text-sm border-y border-matte/10 py-4">
                  <div className="flex justify-between text-emerald-700">
                    <span>Demo Savings</span>
                    <span>− {formatINR(cartDiscountTotal)}</span>
                  </div>
                  <div className="flex justify-between text-charcoal/80">
                    <span>Subtotal</span>
                    <span>{formatINR(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-charcoal/70">
                    <span>Shipping</span>
                    <span>{shippingFee === 0 ? 'Free' : formatINR(shippingFee)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-baseline">
                  <span className="font-heading font-semibold text-base text-matte">
                    Total Payable (Demo)
                  </span>
                  <span className="font-heading font-bold text-2xl text-matte">
                    {formatINR(cartTotal)}
                  </span>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 p-3 rounded-sm bg-red-50 border border-red-200 text-xs text-red-700"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <button type="submit" disabled={submitting} className="btn-gold w-full disabled:opacity-60">
                  <Lock className="w-4 h-4" />
                  {submitting
                    ? 'Processing Order...'
                    : paymentMethod === 'cod'
                      ? 'Place Demo COD Order'
                      : 'Place Order (Razorpay Test Ready)'}
                </button>
              </aside>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
