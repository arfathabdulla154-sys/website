import { Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { SEO } from '../components/SEO';
import { useStore } from '../context/StoreContext';
import { formatDate, formatINR } from '../lib/format';

const STATUS_BADGE: Record<string, string> = {
  pending_payment: 'bg-amber-100 text-amber-800',
  paid: 'bg-emerald-100 text-emerald-800',
  processing: 'bg-blue-100 text-blue-800',
  shipped: 'bg-indigo-100 text-indigo-800',
  delivered: 'bg-emerald-100 text-emerald-900',
  payment_failed: 'bg-red-100 text-red-800',
  cancelled: 'bg-neutral-200 text-neutral-700',
};

export function OrderHistoryPage() {
  const { orders } = useStore();

  return (
    <>
      <SEO
        title="Order History"
        description="Track your orders placed with Shree Lakshmi Textiles & Cosmetics."
        path="/orders"
        noIndex
      />

      <section className="bg-dark-radial text-ivory py-14 border-b border-gold/25">
        <div className="container-lux">
          <Breadcrumb dark items={[{ label: 'Home', to: '/' }, { label: 'Order History' }]} />
          <h1 className="font-heading font-bold text-3xl sm:text-4xl text-gold mt-1">
            Order History
          </h1>
          <p className="text-ivory/70 text-sm mt-2">
            Orders placed in this browser session appear below (synced via backend DB once
            connected).
          </p>
        </div>
      </section>

      <section className="bg-ivory py-14 min-h-[55vh]">
        <div className="container-lux max-w-4xl">
          {orders.length === 0 ? (
            <div className="bg-white border border-matte/10 rounded-sm p-12 text-center shadow-card space-y-4">
              <Package className="w-10 h-10 text-gold-luxury mx-auto" />
              <h2 className="font-heading font-bold text-xl text-matte">No orders yet</h2>
              <p className="text-sm text-charcoal/70">
                Once you complete a checkout, your order summary and status will appear here.
              </p>
              <Link to="/products" className="btn-gold">
                Shop Products
              </Link>
            </div>
          ) : (
            <div className="space-y-5">
              {orders.map((order) => (
                <article
                  key={order.id}
                  className="bg-white border border-matte/10 rounded-sm p-6 shadow-card space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-matte/10 pb-3">
                    <div>
                      <p className="font-heading font-bold text-base text-matte">
                        {order.orderNumber}
                      </p>
                      <p className="text-xs text-charcoal/60">{formatDate(order.createdAt)}</p>
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-sm font-nav text-[10px] font-bold uppercase tracking-wider ${
                        STATUS_BADGE[order.status] || 'bg-neutral-100 text-neutral-700'
                      }`}
                    >
                      {order.status.replace('_', ' ')}
                    </span>
                  </div>

                  <ul className="space-y-2 text-sm">
                    {order.items.map((item) => (
                      <li key={`${order.id}-${item.productId}`} className="flex justify-between gap-2">
                        <span className="text-charcoal/80">
                          {item.name} × {item.quantity}
                        </span>
                        <span className="font-medium text-matte">
                          {formatINR(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-matte/10 text-sm">
                    <span className="text-xs text-charcoal/60">
                      Deliver to: {order.customer.city}, {order.customer.state} –{' '}
                      {order.customer.pincode}
                    </span>
                    <span className="font-heading font-bold text-base text-matte">
                      Total (Demo): {formatINR(order.totalAmount)}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
