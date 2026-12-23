import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { IntroAnimation } from './components/IntroAnimation';
import { Layout } from './components/Layout';
import { StoreProvider } from './context/StoreContext';

// Lazy-load page bundles for optimal Core Web Vitals & code splitting
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const CategoryPage = lazy(() =>
  import('./pages/CategoryPage').then((m) => ({ default: m.CategoryPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const TextilePrintingPage = lazy(() =>
  import('./pages/TextilePrintingPage').then((m) => ({ default: m.TextilePrintingPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const CartPage = lazy(() => import('./pages/CartPage').then((m) => ({ default: m.CartPage })));
const CheckoutPage = lazy(() =>
  import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const OrderHistoryPage = lazy(() =>
  import('./pages/OrderHistoryPage').then((m) => ({ default: m.OrderHistoryPage }))
);
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));
const PolicyPage = lazy(() =>
  import('./pages/PolicyPage').then((m) => ({ default: m.PolicyPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function PageFallback() {
  return (
    <div className="min-h-[55vh] flex items-center justify-center bg-ivory">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
        <span className="font-nav text-[10px] uppercase tracking-[0.2em] text-charcoal/55">
          Loading
        </span>
      </div>
    </div>
  );
}

export function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <IntroAnimation />
        <Layout>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route
                path="/textiles-fabrics"
                element={<CategoryPage categorySlug="textiles-fabrics" />}
              />
              <Route path="/garments" element={<CategoryPage categorySlug="garments" />} />
              <Route
                path="/fashion-accessories"
                element={<CategoryPage categorySlug="fashion-accessories" />}
              />
              <Route
                path="/cosmetics-beauty"
                element={<CategoryPage categorySlug="cosmetics-beauty" />}
              />
              <Route path="/products/:slug" element={<ProductDetailPage />} />
              <Route path="/textile-printing" element={<TextilePrintingPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/orders" element={<OrderHistoryPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/privacy-policy" element={<PolicyPage policyKey="privacy" />} />
              <Route path="/terms-conditions" element={<PolicyPage policyKey="terms" />} />
              <Route
                path="/shipping-delivery-policy"
                element={<PolicyPage policyKey="shipping" />}
              />
              <Route
                path="/return-refund-policy"
                element={<PolicyPage policyKey="returns" />}
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
