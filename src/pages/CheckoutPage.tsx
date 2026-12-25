import {
  AlertCircle,
  Building2,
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

type PaymentChannel = 'upi' | 'card' | 'netbanking' | 'international' | 'cod';

const ONLINE_CHANNELS: Array<{
  id: Exclude<PaymentChannel, 'cod'>;
  title: string;
  subtitle: string;
  icon: typeof Smartphone;
  badges: string[];
}> = [
  {
    id: 'upi',
    title: 'UPI & Apps',
    subtitle: 'Instant payment via GPay, PhonePe, Paytm or any UPI ID',
    icon: Smartphone,
    badges: ['GPay', 'PhonePe', 'Paytm', 'BHIM'],
  },
  {
    id: 'card',
    title: 'Credit / Debit Cards',
    subtitle: 'All Indian bank cards + EMI options',
    icon: CreditCard,
    badges: ['Visa', 'Mastercard', 'RuPay', 'Amex'],
  },
  {
    id: 'netbanking',
    title: 'Net Banking & Wallets',
    subtitle: 'SBI, HDFC, ICICI, Axis, Federal & digital wallets',
    icon: Building2,
    badges: ['Net Banking', 'Wallets', 'EMI'],
  },
  {
    id: 'international',
    title: 'International Cards',
    subtitle: 'Global Visa, Mastercard & Amex cards accepted',
    icon: Globe,
    badges: ['Global Visa', 'Mastercard', 'Amex'],
  },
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
  const [selectedChannel, setSelectedChannel] = useState<PaymentChannel>('upi');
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

  const paymentMethod: PaymentMethod = selectedChannel === 'cod' ? 'cod' : 'razorpay';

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
      setError('Please enter your full name for delivery.');
      return;
    }
    if (!/^[+\d][\d\s-]{7,16}$/.test(customer.phone.trim())) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
      setError('Please enter a valid email address for your receipt.');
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
          'Online payment gateway (Razorpay) is awaiting merchant key activation. No money has been charged. You can complete this order directly by phone or email below.'
        );
      } else {
        setError(serverRes.error || 'Unable to start payment. Please try again.');
      }
      return;
    }

    const sdkReady = await loadRazorpayScript();
    if (!sdkReady || !window.Razorpay) {
      setSubmitting(false);
      setError('Unable to load the secure payment window. Please check your connection and retry.');
      return;
    }

    // Prioritize the exact payment channel the shopper selected
    const preferredOrder =
      selectedChannel === 'card' || selectedChannel === 'international'
        ? ['block.cards_block', 'block.upi_block', 'block.more_block']
        : selectedChannel === 'netbanking'
          ? ['block.more_block', 'block.upi_block', 'block.cards_block']
          : ['block.upi_block', 'block.cards_block', 'block.more_block'];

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
        method:
          selectedChannel === 'international' ? 'card' : selectedChannel,
      },
      notes: {
        order_number: orderNumber,
        city: customer.city,
        pincode: customer.pincode,
      },
      theme: {
        color: '#D6B56D',
      },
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
          sequence: preferredOrder,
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
                ? 'Payment Confirmed — Preparing Dispatch'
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
        description="Choose GPay, PhonePe, Paytm, UPI, Credit/Debit Cards, Net Banking, or International Cards and complete your purchase."
        path="/checkout"
        noIndex
      />

      <section className="bg-dark-radial text-ivory py-12 border-b border-gold/25">
        <div className="container-lux">
          <Breadcrumb
            dark
            items={[
              { label: 'Home', to: '/' },
              { label: 'Cart', to: '/cart' },
              { label: 'Purchase & Payment' },
            ]}
          />
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-gold mt-1">
            Payment &amp; Checkout
          </h1>
          <p className="text-ivory/75 text-sm mt-1.5">
            Choose GPay / UPI, Cards, Net Banking, International Cards, or Cash on Delivery (COD).
          </p>
        </div>
      </section>

      <section className="bg-ivory py-10 lg:py-14">
        <div className="container-lux">
          {lines.length === 0 ? (
            <div className="text-center py-16 bg-white border border-matte/10 rounded-sm max-w-lg mx-auto space-y-4">
              <h2 className="font-heading font-bold text-2xl text-matte">Nothing to purchase yet</h2>
              <p className="text-sm text-charcoal/70">Select a product to proceed directly to payment.</p>
              <Link to="/products" className="btn-gold">
                Browse Catalogue
              </Link>
            </div>
          ) : (
            <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                {/* Step 1: Payment Options FIRST — visible immediately after clicking Purchase */}
                <div
                  id="payment"
                  className="bg-white border border-gold/45 rounded-sm p-6 sm:p-8 shadow-luxury space-y-4 scroll-mt-24"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-heading font-bold text-xl text-matte">
                      1. Choose Payment Option
                    </h2>
                    <span className="text-[10px] font-nav font-bold uppercase tracking-wider px-2.5 py-1 bg-matte text-gold rounded-sm">
                      Secured by Razorpay
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {ONLINE_CHANNELS.map((ch) => {
                      const active = selectedChannel === ch.id;
                      const Icon = ch.icon;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => setSelectedChannel(ch.id)}
                          aria-pressed={active}
                          className={`text-left p-4 rounded-sm border-2 transition-all ${
                            active
                              ? 'border-gold bg-beige/60 shadow-card'
                              : 'border-matte/10 bg-white hover:border-gold/55'
                          }`}
                        >
                          <div className="flex items-start gap-2.5">
                            <div
                              className={`w-8 h-8 rounded-sm grid place-items-center shrink-0 ${
                                active ? 'bg-matte text-gold' : 'bg-beige text-matte'
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-heading font-semibold text-sm text-matte">
                                {ch.title}
                              </p>
                              <p className="text-[11px] text-charcoal/65 mt-0.5 leading-snug">
                                {ch.subtitle}
                              </p>
                              <div className="flex flex-wrap gap-1 mt-2">
                                {ch.badges.map((b) => (
                                  <span
                                    key={b}
                                    className="px-1.5 py-0.5 text-[9px] font-nav font-semibold uppercase tracking-wide bg-white border border-matte/15 rounded-sm text-charcoal/80"
                                  >
                                    {b}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {settings.codEnabled && (
                  <button
                    type="button"
                    onClick={() => setSelectedChannel('cod')}
                    aria-pressed={selectedChannel === 'cod'}
                    className={`w-full text-left p-4 rounded-sm border-2 transition-all flex items-center justify-between gap-3 ${
                      selectedChannel === 'cod'
                        ? 'border-gold bg-beige/60 shadow-card'
                        : 'border-matte/10 bg-white hover:border-gold/55'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-sm grid place-items-center shrink-0 ${
                          selectedChannel === 'cod' ? 'bg-matte text-gold' : 'bg-beige text-matte'
                        }`}
                      >
                        <Truck className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-heading font-semibold text-sm text-matte">
                          Cash on Delivery (COD)
                        </p>
                        <p className="text-[11px] text-charcoal/65">
                          Pay directly with cash or UPI when your order arrives at your doorstep.
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 px-2 py-0.5 text-[9px] font-nav font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 rounded-sm">
                      Available
                    </span>
                  </button>
                  )}

                  <div className="flex items-center gap-2 text-xs text-charcoal/65 pt-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>
                      256-bit SSL encrypted. UPI, Card &amp; Bank details are processed strictly by
                      Razorpay — never stored on our website.
                    </span>
                  </div>
                </div>

                {/* Step 2: Delivery Address */}
                <div className="bg-white border border-matte/10 rounded-sm p-6 sm:p-8 shadow-card space-y-5">
                  <h2 className="font-heading font-bold text-xl text-matte">
                    2. Delivery Address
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
                      Email Address (For Receipt) *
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
              </div>

              {/* Sticky Order Summary & Pay Action */}
              <aside className="lg:col-span-5 bg-white border border-gold/45 rounded-sm p-6 sm:p-8 shadow-luxury space-y-5 sticky top-24">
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
                    : selectedChannel === 'cod'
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
