import { ArrowUp, CheckCircle2, Info, X, AlertCircle } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Footer } from './Footer';
import { Header } from './Header';

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const { toasts, dismissToast } = useStore();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[150] btn-gold"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />

      {/* Back to top */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`fixed right-5 bottom-5 z-40 w-11 h-11 rounded-full bg-matte text-gold border border-gold/70 shadow-luxury grid place-items-center transition-all duration-300 hover:bg-gold hover:text-matte ${
          showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" />
      </button>

      {/* Toast Notifications */}
      <div
        aria-live="polite"
        className="fixed bottom-5 left-5 z-[110] flex flex-col gap-2 max-w-sm w-[calc(100%-5rem)]"
      >
        {toasts.map((toast) => {
          const Icon =
            toast.type === 'error'
              ? AlertCircle
              : toast.type === 'info'
                ? Info
                : CheckCircle2;
          return (
            <div
              key={toast.id}
              className="flex items-center gap-3 px-4 py-3 rounded-sm bg-matte text-ivory border border-gold/45 shadow-luxury text-sm"
            >
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  toast.type === 'error'
                    ? 'text-red-400'
                    : toast.type === 'info'
                      ? 'text-gold-light'
                      : 'text-emerald-400'
                }`}
              />
              <span className="flex-1">{toast.text}</span>
              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="text-ivory/50 hover:text-gold"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
