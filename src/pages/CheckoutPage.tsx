import {
  AlertCircle,
  CheckCircle2,
  CreditCard,
  Globe,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Smartphone,
  Truck,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { SEO } from '../components/SEO';
import { SITE } from '../config/site';
import { useStore } from '../context/StoreContext';
import { trackBeginCheckout, trackPhoneClick, trackPurchase } from '../lib/analytics';
import { createServerOrder, verifyRazorpayPayment } from '../lib/api';
import { formatINR, makeId } from '../lib/format';
import { loadRazorpayScript } from '../lib/razorpay';
import { CustomerDetails, Order, PaymentMethod } from '../types';

interface RazorpayInstance {
  open: () => void;
  on: (event: string, cb: (resp: Record<string, unknown>) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

const PAYMENT_BADGES = [
  'GPay',
  'PhonePe',
  'Paytm',
  'UPI',
  'Visa',
  'Mastercard',
  'RuPay',
  'Amex',
  'Net Banking',
  'International Cards',
];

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
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('razorpay');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [gatewayUnavailable, setGatewayUnavailable] = useState(false);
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
    setGatewayUnavailable(false);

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
      setError('Please enter a valid 6-digit PIN code.');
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

    // Cash on Delivery (only when enabled by owner in Admin Settings)
    if (paymentMethod === 'cod') {
      const codOrder: Order = {
        id: orderId,
        orderNumber,
        createdAt: new Date().toISOString(),
        customer,
        items: orderItems,
        subtotal: cartSubtotal,
        discountTotal: cartDiscountTotal,
        shippingFee,
        totalAmount: cartTotal,
        paymentMethod: 'cod',
        paymentStatus: 'pending',
        status: 'processing',
      };
      recordOrder(codOrder);
      trackPurchase(codOrder);
      clearCart();
      setCompletedOrder(codOrder);
      setSubmitting(false);
      pushToast(`Order ${orderNumber} confirmed.`);
      return;
    }

    // Online Payment: Create server-side Razorpay order with authoritative pricing
    const serverRes = await createServerOrder({
      orderNumber,
      customer,
      items: lines.map(({ item }) => ({ productId: item.productId, quantity: item.quantity })),
      paymentMethod: 'razorpay',
      amountInr: cartTotal,
    });

    if (!serverRes.ok || !serverRes.data?.razorpayOrderId) {
      setSubmitting(false);
      if (serverRes.code === 'GATEWAY_NOT_CONFIGURED' || serverRes.mode === 'demo_local') {
        setGatewayUnavailable(true);
        setError(
          'Online payment checkout is awaiting final merchant gateway activation. You can complete this order directly by phone or email below — no money has been charged.'
        );
      } else {
        setError(serverRes.error || 'Unable to start payment. Please try again.');
      }
      return;
    }

    // Load official Razorpay Standard Checkout SDK dynamically
    const sdkReady = await loadRazorpayScript();
    if (!sdkReady || !window.Razorpay) {
      setSubmitting(false);
      setError('Unable to load the secure payment window. Please check your connection and retry.');
      return;
    }

    const rzpKey = serverRes.data.razorpayKeyId || SITE.integrations.razorpayKeyId;
    const rzp = new window.Razorpay({
      key: rzpKey,
      amount: serverRes.data.amount || cartTotal * 100,
      currency: serverRes.data.currency || 'INR',
      name: SITE.name,
      description: `Order ${orderNumber}`,
      image: `${SITE.domain}${SITE.logoMark}`,
      order_id: serverRes.data.razorpayOrderId,
      prefill: {
        name: customer.fullName.trim(),
        email: customer.email.trim(),
        contact: customer.phone.trim(),
      },
      notes: {
        order_number: orderNumber,
        city: customer.city,
        pincode: customer.pincode,
      },
      theme: {
        color: '#D6B56D',
      },
      // Enable all Indian & international payment methods configured in Razorpay Dashboard
      config: {
        display: {
          blocks: {
            upi_block: {
              name: 'UPI & Apps (GPay, PhonePe, Paytm)',
              instruments: [{ method: 'upi' }],
            },
            cards_block: {
              name: 'Domestic & International Cards',
              instruments: [{ method: 'card' }],
            },
            more_block: {
              name: 'Net Banking, Wallets & EMI',
              instruments: [
                { method: 'netbanking' },
                { method: 'wallet' },
                { method: 'emi' },
              ],
            },
          },
          sequence: ['block.upi_block', 'block.cards_block', 'block.more_block'],
          preferences: {
            show_default_blocks: true,
          },
        },
      },
      handler: async (resp: {
        razorpay_order_id: string;
        razorpay_payment_id: string;
        razorpay_signature: string;
      }) => {
        const verify = await verifyRazorpayPayment({
          orderId,
          ...resp,
        });

        const verified = Boolean(verify.ok && verify.data?.verified);
        const finalized: Order = {
          id: orderId,
          orderNumber,
          createdAt: new Date().toISOString(),
          customer,
          items: orderItems,
          subtotal: serverRes.data?.subtotal ?? cartSubtotal,
          discountTotal: cartDiscountTotal,
          shippingFee: serverRes.data?.shippingFee ?? shippingFee,
          totalAmount: serverRes.data?.totalAmount ?? cartTotal,
          paymentMethod: 'razorpay',
          paymentStatus: verified ? 'paid' : 'pending',
          razorpayOrderId: resp.razorpay_order_id,
          razorpayPaymentId: resp.razorpay_payment_id,
          status: verified ? 'paid' : 'pending_payment',
        };
        recordOrder(finalized);
        if (verified) {
          trackPurchase(finalized);
          pushToast(`Payment successful! Order ${orderNumber} confirmed.`);
        } else {
          pushToast('Payment received — verification pending.', 'info');
        }
        clearCart();
        setCompletedOrder(finalized);
        setSubmitting(false);
      },
      modal: {
        ondismiss: () => {
          setError('Payment was cancelled before completion. Your cart items are still saved.');
          setSubmitting(false);
        },
      },
    });

    rzp.on('payment.failed', (resp: Record<string, unknown>) => {
      const errObj = (resp.error || {}) as { description?: string };
      setError(
        errObj.description || 'Payment failed. Please try another UPI app, card, or bank option.'
      );
      setSubmitting(false);
    });

    rzp.open();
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
              {completedOrder.paymentStatus === 'paid'
                ? 'Payment Confirmed'
                : completedOrder.paymentMethod === 'cod'
                  ? 'Order Confirmed — Cash on Delivery'
                  : 'Order Received — Verification Pending'}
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
                <strong>Total Amount:</strong> {formatINR(completedOrder.totalAmount)}
              </p>
              <p>
                <strong>Payment Method:</strong>{' '}
                {completedOrder.paymentMethod === 'cod'
                  ? 'Cash on Delivery'
                  : 'Online Payment (UPI / Cards / Net Banking)'}
              </p>
              <p>
                <strong>Payment Status:</strong>{' '}
                <span className="capitalize font-semibold">{completedOrder.paymentStatus}</span>
              </p>
              {completedOrder.razorpayPaymentId && (
                <p>
                  <strong>Transaction ID:</strong>{' '}
                  <code className="text-xs">{completedOrder.razorpayPaymentId}</code>
                </p>
              )}
              <p>
                <strong>Delivery Address:</strong> {completedOrder.customer.addressLine1},{' '}
                {completedOrder.customer.city}, {completedOrder.customer.state} –{' '}
                {completedOrder.customer.pincode}
              </p>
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
      <SEO
        title="Secure Checkout"
        description="Pay securely with GPay, UPI, PhonePe, Paytm, Credit/Debit Cards, Net Banking, and International Cards."
        path="/checkout"
        noIndex
      />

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
          <p className="text-ivory/70 text-sm mt-2">
            GPay · PhonePe · Paytm · UPI · All Domestic &amp; International Cards · Net Banking
          </p>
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
                    2. Choose Payment Method
                  </h2>

                  <label className="flex items-start gap-3 p-5 rounded-sm border-2 border-gold/65 bg-beige/40 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'razorpay'}
                      onChange={() => setPaymentMethod('razorpay')}
                      className="mt-1 accent-gold-dark"
                    />
                    <div className="space-y-3 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="flex items-center gap-2 font-heading font-semibold text-sm sm:text-base text-matte">
                          <CreditCard className="w-4 h-4 text-gold-luxury" />
                          Pay Online — All Indian &amp; International Methods
                        </span>
                        <span className="text-[10px] font-nav font-bold uppercase tracking-wider px-2 py-0.5 bg-matte text-gold rounded-sm">
                          Secured by Razorpay
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-charcoal/80">
                        <div className="flex items-center gap-1.5">
                          <Smartphone className="w-3.5 h-3.5 text-gold-luxury shrink-0" />
                          <span>GPay, PhonePe, Paytm, UPI</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <CreditCard className="w-3.5 h-3.5 text-gold-luxury shrink-0" />
                          <span>Credit / Debit Cards &amp; EMI</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Globe className="w-3.5 h-3.5 text-gold-luxury shrink-0" />
                          <span>International Cards &amp; Banks</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {PAYMENT_BADGES.map((badge) => (
                          <span
                            key={badge}
                            className="px-2 py-1 text-[10px] font-nav font-semibold uppercase tracking-wide bg-white border border-matte/15 rounded-sm text-charcoal/80"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>
                  </label>

                  {settings.codEnabled && (
                    <label className="flex items-start gap-3 p-4 rounded-sm border border-matte/15 cursor-pointer hover:border-gold/50 transition-colors">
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
                          Cash on Delivery (COD)
                        </span>
                        <p className="text-xs text-charcoal/70">
                          Pay directly when your order arrives at your delivery address.
                        </p>
                      </div>
                    </label>
                  )}

                  <div className="flex items-center gap-2 text-xs text-charcoal/65 pt-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>
                      256-bit SSL encrypted checkout. Card, UPI, and bank details are processed
                      exclusively by Razorpay — never stored on our website.
                    </span>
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
                    <span>Offer Savings</span>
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
                    Total Payable
                  </span>
                  <span className="font-heading font-bold text-2xl text-matte">
                    {formatINR(cartTotal)}
                  </span>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="space-y-2.5 p-3.5 rounded-sm bg-red-50 border border-red-200 text-xs text-red-800 leading-relaxed"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                      <span>{error}</span>
                    </div>
                    {gatewayUnavailable && (
                      <div className="flex flex-wrap gap-3 pt-1 border-t border-red-200/70">
                        <a
                          href={SITE.phoneHref}
                          onClick={() => trackPhoneClick()}
                          className="inline-flex items-center gap-1 font-semibold underline hover:text-matte"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          {SITE.phoneDisplay}
                        </a>
                        <a
                          href={SITE.emailHref}
                          className="inline-flex items-center gap-1 font-semibold underline hover:text-matte"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          {SITE.email}
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-gold w-full disabled:opacity-60"
                >
                  <Lock className="w-4 h-4" />
                  {submitting
                    ? 'Opening Secure Payment...'
                    : paymentMethod === 'cod'
                      ? `Confirm COD Order · ${formatINR(cartTotal)}`
                      : `Pay ${formatINR(cartTotal)} Securely`}
                </button>
              </aside>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
