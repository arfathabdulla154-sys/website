import { Menu, Package, Search, ShieldCheck, ShoppingBag, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { SITE } from '../config/site';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/products', label: 'Shop' },
  { to: '/textiles-fabrics', label: 'Textiles' },
  { to: '/garments', label: 'Garments' },
  { to: '/fashion-accessories', label: 'Accessories' },
  { to: '/cosmetics-beauty', label: 'Cosmetics' },
  { to: '/textile-printing', label: 'Printing' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const { cartCount } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    navigate(trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : '/products');
  };

  return (
    <>
      {/* Subtle Demo Mode Announcement Bar */}
      <div className="bg-matte border-b border-gold/20 text-[11px] font-nav tracking-[0.12em] uppercase text-ivory/80">
        <div className="container-lux py-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-gold-light">
            Demo Preview · All Displayed Prices Are Sample Demo Rates
          </span>
          <div className="hidden sm:flex items-center gap-5">
            <a
              href={SITE.phoneHref}
              className="hover:text-gold transition-colors"
            >
              {SITE.phoneDisplay}
            </a>
            <a
              href={SITE.emailHref}
              className="hover:text-gold transition-colors lowercase tracking-normal"
            >
              {SITE.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-matte backdrop-blur-md border-gold/35 shadow-luxury'
            : 'bg-matte border-gold/20'
        }`}
      >
        <div className="container-lux h-[74px] flex items-center justify-between gap-2 xl:gap-3">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 group"
            aria-label={SITE.name}
          >
            <img
              src={SITE.logoMark}
              alt={SITE.name}
              width={40}
              height={40}
              className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <span className="flex flex-col leading-none">
              <span className="font-heading font-bold text-xs sm:text-sm tracking-[0.12em] text-gold uppercase">
                {SITE.shortName}
              </span>
              <span className="font-nav text-[8.5px] sm:text-[9px] tracking-[0.18em] text-ivory/75 uppercase mt-1">
                {SITE.subName}
              </span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex items-center gap-3 2xl:gap-4 min-w-0" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `font-nav text-[10.5px] 2xl:text-[11px] font-medium uppercase tracking-[0.08em] transition-colors whitespace-nowrap py-1 border-b-2 ${
                    isActive
                      ? 'text-gold border-gold'
                      : 'text-ivory/85 border-transparent hover:text-gold'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Search products"
              className="p-1.5 sm:p-2 text-ivory/85 hover:text-gold transition-colors rounded-sm"
            >
              <Search className="w-[17px] h-[17px]" />
            </button>
            <Link
              to="/orders"
              aria-label="Order history"
              title="Order History"
              className="hidden sm:inline-flex p-1.5 sm:p-2 text-ivory/85 hover:text-gold transition-colors rounded-sm"
            >
              <Package className="w-[17px] h-[17px]" />
            </Link>
            <Link
              to="/admin"
              aria-label="Admin dashboard"
              title="Admin Dashboard"
              className="hidden sm:inline-flex p-1.5 sm:p-2 text-ivory/85 hover:text-gold transition-colors rounded-sm"
            >
              <ShieldCheck className="w-[17px] h-[17px]" />
            </Link>
            <Link
              to="/cart"
              aria-label={`Shopping cart with ${cartCount} items`}
              className="relative inline-flex items-center gap-1.5 px-2.5 py-2 border border-gold/55 rounded-sm text-gold hover:bg-gold hover:text-matte transition-all duration-300"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="font-nav text-[11px] font-semibold">{cartCount}</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="xl:hidden p-2 text-gold hover:text-gold-light transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Inline Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-gold/20 bg-charcoal">
            <form
              onSubmit={submitSearch}
              className="container-lux py-3.5 flex items-center gap-3"
            >
              <Search className="w-4 h-4 text-gold shrink-0" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search cotton fabric, silk, kurti, handbag, lipstick, kajal..."
                className="flex-1 bg-transparent text-ivory text-sm placeholder:text-ivory/45 focus:outline-none"
              />
              <button type="submit" className="btn-gold !py-2 !px-4 !text-[11px]">
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 text-ivory/60 hover:text-gold"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="xl:hidden bg-matte border-t border-gold/25 max-h-[calc(100vh-76px)] overflow-y-auto"
          >
            <div className="container-lux py-5 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `font-nav text-xs uppercase tracking-[0.16em] py-3 px-3 rounded-sm transition-colors ${
                      isActive
                        ? 'bg-gold/15 text-gold border-l-2 border-gold'
                        : 'text-ivory/85 hover:bg-white/5 hover:text-gold'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="border-t border-gold/20 mt-3 pt-4 flex flex-wrap gap-3">
                <Link
                  to="/orders"
                  onClick={() => setMobileOpen(false)}
                  className="btn-outline-gold !py-2.5 !px-4 !text-[11px] flex-1"
                >
                  <Package className="w-3.5 h-3.5" />
                  Orders
                </Link>
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="btn-gold !py-2.5 !px-4 !text-[11px] flex-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Admin
                </Link>
              </div>
              <div className="mt-4 text-xs text-ivory/65 space-y-1.5 px-1">
                <a href={SITE.phoneHref} className="block hover:text-gold">
                  {SITE.phoneDisplay}
                </a>
                <a href={SITE.emailHref} className="block hover:text-gold">
                  {SITE.email}
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
