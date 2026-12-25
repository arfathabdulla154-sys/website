import {
  Download,
  Edit3,
  FileSpreadsheet,
  Inbox,
  LayoutDashboard,
  LogOut,
  Package,
  Plus,
  RotateCcw,
  Settings,
  ShoppingCart,
  Tag,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { SEO } from '../components/SEO';
import { SITE } from '../config/site';
import { useStore } from '../context/StoreContext';
import { adminLoginRequest } from '../lib/api';
import { CSV_TEMPLATE, downloadTextFile, exportProductsToCsv, parseProductsCsv } from '../lib/csv';
import { calcDiscountPercent, formatDate, formatINR } from '../lib/format';
import { CategorySlug, OrderStatus, Product } from '../types';

type AdminTab = 'dashboard' | 'products' | 'categories' | 'orders' | 'enquiries' | 'settings';

const EMPTY_FORM = {
  name: '',
  sku: '',
  category: 'textiles-fabrics' as CategorySlug,
  description: '',
  highlightsText: '',
  originalPrice: 999,
  offerPrice: 699,
  unit: 'pc',
  stock: 25,
  image: '/images/cotton.jpg',
  brand: SITE.name as string,
  featured: false,
  bestSeller: false,
  popularity: 80,
  isDemoPrice: false,
};

export function AdminPage() {
  const {
    products,
    categories,
    orders,
    enquiries,
    settings,
    adminSession,
    setAdminSession,
    logoutAdmin,
    addProduct,
    updateProduct,
    deleteProduct,
    resetDemoCatalog,
    updateCategory,
    updateOrderStatus,
    updateEnquiryStatus,
    updateSettings,
    pushToast,
  } = useStore();

  // Login State
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard State
  const [tab, setTab] = useState<AdminTab>('dashboard');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  const stats = useMemo(() => {
    const lowStock = products.filter((p) => p.stock <= 8).length;
    const revenue = orders
      .filter((o) => o.status !== 'cancelled' && o.status !== 'payment_failed')
      .reduce((sum, o) => sum + o.totalAmount, 0);
    const openEnquiries = enquiries.filter((e) => e.status === 'new').length;
    return { lowStock, revenue, openEnquiries };
  }, [products, orders, enquiries]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (!username.trim() || !password) {
      setLoginError('Please enter both username and password.');
      return;
    }
    setLoggingIn(true);
    const res = await adminLoginRequest(username.trim(), password);
    setLoggingIn(false);

    if (res.ok && res.mode === 'api' && res.data) {
      setAdminSession({
        authenticated: true,
        username: res.data.username,
        token: res.data.token,
        mode: 'api',
      });
      pushToast('Signed in via secure backend API.');
      return;
    }

    if (!res.ok && res.mode === 'api') {
      setLoginError(res.error || 'Invalid admin credentials.');
      return;
    }

    // Login requires server-side authentication via /api/admin/login
    setLoginError(
      res.error ||
        'Admin login is unavailable right now. Ensure ADMIN_USERNAME, ADMIN_PASSWORD, and ADMIN_TOKEN_SECRET are configured in Vercel Settings -> Environment Variables.'
    );
  };

  const openAddProduct = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, sku: `SLTC-NEW-${Math.floor(100 + Math.random() * 899)}` });
    setShowProductForm(true);
  };

  const openEditProduct = (p: Product) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      sku: p.sku,
      category: p.category,
      description: p.description,
      highlightsText: p.highlights.join('\n'),
      originalPrice: p.originalPrice,
      offerPrice: p.offerPrice,
      unit: p.unit,
      stock: p.stock,
      image: p.image,
      brand: p.brand,
      featured: p.featured,
      bestSeller: p.bestSeller,
      popularity: p.popularity,
      isDemoPrice: p.isDemoPrice,
    });
    setShowProductForm(true);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      pushToast('Please choose an image under 2 MB.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, image: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const saveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      pushToast('Product name is required.', 'error');
      return;
    }
    const payload = {
      name: form.name.trim(),
      sku: form.sku.trim() || `SLTC-${Date.now().toString().slice(-5)}`,
      category: form.category,
      description: form.description.trim(),
      highlights: form.highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      originalPrice: Math.max(0, Number(form.originalPrice)),
      offerPrice: Math.max(0, Number(form.offerPrice)),
      unit: form.unit.trim() || 'pc',
      stock: Math.max(0, Math.floor(Number(form.stock))),
      image: form.image.trim() || '/images/cotton.jpg',
      brand: form.brand.trim() || SITE.name,
      featured: form.featured,
      bestSeller: form.bestSeller,
      popularity: Number(form.popularity) || 50,
      isDemoPrice: form.isDemoPrice,
      isDemoImage: false,
    };

    if (editingId) {
      updateProduct(editingId, payload);
    } else {
      addProduct(payload);
    }
    setShowProductForm(false);
    setEditingId(null);
  };

  if (!adminSession?.authenticated) {
    return (
      <>
        <SEO title="Admin Login" description="Restricted owner dashboard." path="/admin" noIndex />
        <section className="bg-dark-radial min-h-[78vh] flex items-center py-16">
          <div className="container-lux max-w-md w-full">
            <div className="bg-charcoal border border-gold/35 rounded-sm p-8 shadow-luxury space-y-6 text-ivory">
              <div className="text-center space-y-2">
                <img
                  src={SITE.logoMark}
                  alt={SITE.name}
                  className="h-12 w-auto mx-auto object-contain"
                />
                <span className="eyebrow block">Owner Access</span>
                <h1 className="font-heading font-bold text-2xl text-gold">Admin Dashboard</h1>
                <p className="text-xs text-ivory/60">
                  Manage products, prices, discounts, stock, orders, and customer enquiries.
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block font-nav text-[10px] uppercase tracking-[0.16em] text-gold-light mb-1.5">
                    Username
                  </label>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Admin username"
                    className="input-dark"
                  />
                </div>
                <div>
                  <label className="block font-nav text-[10px] uppercase tracking-[0.16em] text-gold-light mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-dark"
                  />
                </div>

                {loginError && (
                  <div className="text-xs text-amber-200 bg-amber-900/30 border border-amber-500/40 rounded-sm p-3 leading-relaxed">
                    {loginError}
                  </div>
                )}

                <button type="submit" disabled={loggingIn} className="btn-gold w-full">
                  {loggingIn ? 'Verifying...' : 'Sign In'}
                </button>
              </form>

              <p className="pt-4 border-t border-white/10 text-center text-[11px] text-ivory/50">
                Protected Owner Access · Credentials are verified securely on the server.
              </p>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SEO title="Admin Dashboard" description="Store management panel." path="/admin" noIndex />

      <section className="bg-matte text-ivory border-b border-gold/25 py-6">
        <div className="container-lux flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="eyebrow">Store Management</span>
            <h1 className="font-heading font-bold text-2xl text-gold">Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs text-ivory/65">
              Signed in as <strong className="text-ivory">{adminSession.username}</strong>
            </span>
            <button
              type="button"
              onClick={logoutAdmin}
              className="btn-outline-gold !py-2 !px-4 !text-[11px]"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-8 min-h-[70vh]">
        <div className="container-lux grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sidebar */}
          <aside className="lg:col-span-3 space-y-2">
            {(
              [
                { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
                { id: 'products', label: `Products (${products.length})`, icon: Package },
                { id: 'categories', label: 'Categories', icon: Tag },
                { id: 'orders', label: `Orders (${orders.length})`, icon: ShoppingCart },
                { id: 'enquiries', label: `Enquiries (${enquiries.length})`, icon: Inbox },
                { id: 'settings', label: 'Store Settings', icon: Settings },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm font-nav text-xs font-semibold uppercase tracking-[0.12em] border transition-colors ${
                  tab === item.id
                    ? 'bg-matte text-gold border-matte'
                    : 'bg-white text-charcoal border-matte/10 hover:border-gold'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-6">
            {tab === 'dashboard' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Products', value: String(products.length) },
                    { label: 'Low Stock Alerts', value: String(stats.lowStock) },
                    { label: 'Orders Value', value: formatINR(stats.revenue) },
                    { label: 'New Enquiries', value: String(stats.openEnquiries) },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      className="bg-white border border-matte/10 rounded-sm p-5 shadow-card"
                    >
                      <p className="font-nav text-[10px] uppercase tracking-[0.16em] text-charcoal/60">
                        {kpi.label}
                      </p>
                      <p className="font-heading font-bold text-2xl text-matte mt-1">{kpi.value}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white border border-matte/10 rounded-sm p-6 shadow-card space-y-3">
                  <h2 className="font-heading font-bold text-lg text-matte">Quick Actions</h2>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setTab('products');
                        openAddProduct();
                      }}
                      className="btn-gold !py-2.5 !px-5 !text-[11px]"
                    >
                      <Plus className="w-4 h-4" />
                      Add New Product
                    </button>
                    <button
                      type="button"
                      onClick={resetDemoCatalog}
                      className="btn-outline-dark !py-2.5 !px-5 !text-[11px]"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Reset Catalogue
                    </button>
                  </div>
                </div>
              </div>
            )}

            {tab === 'products' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-heading font-bold text-2xl text-matte">Manage Products</h2>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => downloadTextFile('shree-lakshmi-product-template.csv', CSV_TEMPLATE)}
                      className="btn-outline-dark !py-2 !px-3.5 !text-[10px]"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5" />
                      CSV Template
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        downloadTextFile('shree-lakshmi-catalogue.csv', exportProductsToCsv(products))
                      }
                      className="btn-outline-dark !py-2 !px-3.5 !text-[10px]"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export CSV
                    </button>
                    <label className="btn-outline-dark !py-2 !px-3.5 !text-[10px] cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      Import CSV
                      <input
                        type="file"
                        accept=".csv,text/csv"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const reader = new FileReader();
                          reader.onload = () => {
                            const text = typeof reader.result === 'string' ? reader.result : '';
                            const existing = new Set(products.map((p) => p.sku));
                            const rows = parseProductsCsv(text, existing, SITE.name);
                            if (rows.length === 0) {
                              pushToast('No new valid rows found in CSV (check unique SKU & image URL).', 'error');
                              return;
                            }
                            rows.forEach((row) => addProduct(row));
                            pushToast(`Imported ${rows.length} unique products from CSV!`);
                          };
                          reader.readAsText(file);
                          e.target.value = '';
                        }}
                      />
                    </label>
                    <button type="button" onClick={openAddProduct} className="btn-gold !py-2.5 !px-5 !text-[11px]">
                      <Plus className="w-4 h-4" />
                      Add Product
                    </button>
                  </div>
                </div>

                <div className="bg-white border border-matte/10 rounded-sm shadow-card overflow-x-auto">
                  <table className="w-full text-left text-sm min-w-[680px]">
                    <thead className="bg-beige/70 border-b border-matte/10 font-nav text-[10px] uppercase tracking-[0.15em] text-charcoal/70">
                      <tr>
                        <th className="py-3 px-4">Product</th>
                        <th className="py-3 px-3">Category</th>
                        <th className="py-3 px-3">MRP / Offer</th>
                        <th className="py-3 px-3">Stock</th>
                        <th className="py-3 px-3">Flags</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-matte/10">
                      {products.map((p) => (
                        <tr key={p.id} className="hover:bg-beige/25">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={p.image}
                                alt=""
                                className="w-11 h-11 rounded-sm object-cover bg-beige shrink-0"
                              />
                              <div>
                                <p className="font-medium text-matte">{p.name}</p>
                                <p className="text-[11px] text-charcoal/55">{p.sku}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-3 text-xs text-charcoal/75">{p.category}</td>
                          <td className="py-3 px-3 whitespace-nowrap">
                            <span className="font-semibold text-matte">{formatINR(p.offerPrice)}</span>{' '}
                            <span className="text-xs line-through text-charcoal/45">
                              {formatINR(p.originalPrice)}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-xs">{p.stock}</td>
                          <td className="py-3 px-3 text-[10px] font-nav uppercase">
                            {p.featured && (
                              <span className="inline-block mr-1 px-1.5 py-0.5 bg-matte text-gold rounded-sm">
                                Featured
                              </span>
                            )}
                            {p.bestSeller && (
                              <span className="inline-block px-1.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-sm">
                                Best
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => openEditProduct(p)}
                              aria-label={`Edit ${p.name}`}
                              className="p-2 text-matte hover:text-gold-luxury"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteProduct(p.id)}
                              aria-label={`Delete ${p.name}`}
                              className="p-2 text-charcoal/50 hover:text-red-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {tab === 'categories' && (
              <div className="space-y-4">
                <h2 className="font-heading font-bold text-2xl text-matte">Manage Categories</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {categories.map((cat) => (
                    <div
                      key={cat.slug}
                      className="bg-white border border-matte/10 rounded-sm p-5 shadow-card space-y-3"
                    >
                      <div className="flex items-center gap-3">
                        <img src={cat.image} alt="" className="w-14 h-14 rounded-sm object-cover" />
                        <div>
                          <h3 className="font-heading font-semibold text-base text-matte">{cat.name}</h3>
                          <p className="text-[11px] text-charcoal/55">{cat.route}</p>
                        </div>
                      </div>
                      <label className="block text-xs font-medium text-charcoal/75">
                        Description
                        <textarea
                          rows={2}
                          defaultValue={cat.description}
                          onBlur={(e) => updateCategory(cat.slug, { description: e.target.value })}
                          className="input-lux mt-1"
                        />
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'orders' && (
              <div className="space-y-4">
                <h2 className="font-heading font-bold text-2xl text-matte">Customer Orders</h2>
                {orders.length === 0 ? (
                  <p className="bg-white border border-matte/10 rounded-sm p-8 text-sm text-charcoal/70">
                    No orders recorded yet.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="bg-white border border-matte/10 rounded-sm p-5 shadow-card space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="font-heading font-bold text-base text-matte">
                              {order.orderNumber}
                            </p>
                            <p className="text-xs text-charcoal/60">
                              {order.customer.fullName} · {order.customer.phone} ·{' '}
                              {formatDate(order.createdAt)}
                            </p>
                          </div>
                          <select
                            value={order.status}
                            onChange={(e) =>
                              updateOrderStatus(order.id, e.target.value as OrderStatus)
                            }
                            className="input-lux !w-auto !py-1.5 text-xs"
                          >
                            <option value="pending_payment">Pending Payment</option>
                            <option value="paid">Paid</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="payment_failed">Payment Failed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </div>
                        <p className="text-xs text-charcoal/75">
                          {order.items.length} line item(s) · Total:{' '}
                          <strong>{formatINR(order.totalAmount)}</strong> ({order.paymentMethod})
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'enquiries' && (
              <div className="space-y-4">
                <h2 className="font-heading font-bold text-2xl text-matte">Customer Enquiries</h2>
                {enquiries.length === 0 ? (
                  <p className="bg-white border border-matte/10 rounded-sm p-8 text-sm text-charcoal/70">
                    No customer enquiries logged yet.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {enquiries.map((enq) => (
                      <div
                        key={enq.id}
                        className="bg-white border border-matte/10 rounded-sm p-5 shadow-card space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <p className="font-heading font-semibold text-matte">{enq.subject}</p>
                            <p className="text-xs text-charcoal/60">
                              {enq.name} · {enq.phone} · {enq.email} · {formatDate(enq.createdAt)}
                            </p>
                          </div>
                          <select
                            value={enq.status}
                            onChange={(e) =>
                              updateEnquiryStatus(
                                enq.id,
                                e.target.value as 'new' | 'reviewed' | 'resolved'
                              )
                            }
                            className="input-lux !w-auto !py-1.5 text-xs"
                          >
                            <option value="new">New</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="resolved">Resolved</option>
                          </select>
                        </div>
                        <p className="text-sm text-charcoal/80">{enq.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'settings' && (
              <div className="bg-white border border-matte/10 rounded-sm p-6 shadow-card space-y-5 max-w-xl">
                <h2 className="font-heading font-bold text-2xl text-matte">Store Settings</h2>
                <label className="flex items-center justify-between gap-4 p-4 border border-matte/10 rounded-sm cursor-pointer">
                  <div>
                    <p className="font-medium text-sm text-matte">Enable Cash on Delivery (COD)</p>
                    <p className="text-xs text-charcoal/60">
                      Only shown at checkout when explicitly enabled by the business owner.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.codEnabled}
                    onChange={(e) => updateSettings({ codEnabled: e.target.checked })}
                    className="w-4 h-4 accent-gold-dark"
                  />
                </label>

                <div>
                  <label className="block text-xs font-semibold text-charcoal/75 mb-1">
                    Free Shipping Threshold (INR)
                  </label>
                  <input
                    type="number"
                    value={settings.freeShippingThreshold}
                    onChange={(e) =>
                      updateSettings({ freeShippingThreshold: Math.max(0, Number(e.target.value)) })
                    }
                    className="input-lux"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal/75 mb-1">
                    Standard Shipping Fee (INR)
                  </label>
                  <input
                    type="number"
                    value={settings.standardShippingFee}
                    onChange={(e) =>
                      updateSettings({ standardShippingFee: Math.max(0, Number(e.target.value)) })
                    }
                    className="input-lux"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Product Add/Edit Modal */}
      {showProductForm && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[130] bg-matte/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-sm max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-luxury space-y-5">
            <div className="flex items-center justify-between border-b border-matte/10 pb-3">
              <h2 className="font-heading font-bold text-xl text-matte">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setShowProductForm(false)}
                className="p-1 text-charcoal/60 hover:text-matte"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={saveProduct} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-charcoal/75 mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="input-lux"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-charcoal/75 mb-1">SKU</label>
                  <input
                    type="text"
                    value={form.sku}
                    onChange={(e) => setForm({ ...form, sku: e.target.value })}
                    className="input-lux"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-charcoal/75 mb-1">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value as CategorySlug })
                    }
                    className="input-lux"
                  >
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-charcoal/75 mb-1">
                    Unit (pc / mtr / set)
                  </label>
                  <input
                    type="text"
                    value={form.unit}
                    onChange={(e) => setForm({ ...form, unit: e.target.value })}
                    className="input-lux"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-charcoal/75 mb-1">Stock</label>
                  <input
                    type="number"
                    min={0}
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
                    className="input-lux"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-charcoal/75 mb-1">
                    Original Price (₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.originalPrice}
                    onChange={(e) => setForm({ ...form, originalPrice: Number(e.target.value) })}
                    className="input-lux"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-charcoal/75 mb-1">
                    Offer Price (₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.offerPrice}
                    onChange={(e) => setForm({ ...form, offerPrice: Number(e.target.value) })}
                    className="input-lux"
                  />
                </div>
                <div className="flex flex-col justify-center px-3 py-2 bg-beige rounded-sm text-xs">
                  <span className="text-charcoal/60">Auto Discount</span>
                  <span className="font-heading font-bold text-lg text-matte">
                    {calcDiscountPercent(form.originalPrice, form.offerPrice)}% OFF
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal/75 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="input-lux"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal/75 mb-1">
                  Highlights (one per line)
                </label>
                <textarea
                  rows={2}
                  value={form.highlightsText}
                  onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
                  className="input-lux"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block text-xs font-semibold text-charcoal/75 mb-1">
                    Image Path or URL
                  </label>
                  <input
                    type="text"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    className="input-lux"
                  />
                </div>
                <label className="btn-outline-dark !py-3 cursor-pointer">
                  <Upload className="w-4 h-4" />
                  Upload Photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex flex-wrap gap-6 pt-1 text-sm">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="accent-gold-dark"
                  />
                  Featured
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.bestSeller}
                    onChange={(e) => setForm({ ...form, bestSeller: e.target.checked })}
                    className="accent-gold-dark"
                  />
                  Best Seller
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-matte/10">
                <button
                  type="button"
                  onClick={() => setShowProductForm(false)}
                  className="btn-outline-dark"
                >
                  Cancel
                </button>
                <button type="submit" className="btn-gold">
                  {editingId ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
