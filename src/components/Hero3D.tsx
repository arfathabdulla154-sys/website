import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { SITE } from '../config/site';

/**
 * High-speed luxury 3D hero using hardware-accelerated CSS perspective
 * and parallax motion (no heavy WebGL bundles). Graceful static fallback
 * for mobile and reduced-motion preferences.
 */
export function Hero3D() {
  const stageRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(hover: none)').matches) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    if (bgRef.current) {
      bgRef.current.style.transform = `scale(1.06) translate3d(${(-x * 16).toFixed(1)}px, ${(
        -y * 10
      ).toFixed(1)}px, 0)`;
    }
    if (cardsRef.current) {
      cardsRef.current.style.transform = `perspective(1200px) rotateY(${(x * 7).toFixed(
        2
      )}deg) rotateX(${(-y * 5).toFixed(2)}deg)`;
    }
  };

  const onMouseLeave = () => {
    if (bgRef.current) bgRef.current.style.transform = 'scale(1.03) translate3d(0,0,0)';
    if (cardsRef.current) cardsRef.current.style.transform = 'perspective(1200px) rotateY(0) rotateX(0)';
  };

  return (
    <section
      ref={stageRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative min-h-[82vh] max-h-[860px] flex items-center bg-matte text-ivory overflow-hidden"
    >
      {/* Full-bleed luxury textile + handbag + cosmetics composition */}
      <img
        ref={bgRef}
        src="/images/hero-luxury.jpg"
        alt="Luxury silk textiles, black leather handbag, gold jewelry and cosmetics"
        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 ease-out will-change-transform scale-[1.03]"
        fetchPriority="high"
      />

      {/* Matte charcoal gradient vignette for crisp typography contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-matte/95 via-matte/80 to-matte/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-matte via-transparent to-matte/35"
      />
      {/* Subtle warm golden glow accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[15%] w-[460px] h-[460px] rounded-full blur-3xl opacity-25"
        style={{ background: 'radial-gradient(circle, #D6B56D 0%, transparent 70%)' }}
      />

      <div className="container-lux relative z-10 py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Editorial Copy */}
        <div className="lg:col-span-7 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm border border-gold/55 bg-matte/60 backdrop-blur-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
            <span className="font-nav text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              Est. {SITE.established} · Chalai, Thiruvananthapuram
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="font-heading font-bold text-3xl sm:text-5xl lg:text-[3.6rem] leading-[1.12] text-gold-sheen"
          >
            Quality Textiles.
            <br />
            Premium Fashion.
            <br />
            Beauty &amp; Lifestyle.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="text-base sm:text-lg text-ivory/80 max-w-xl leading-relaxed"
          >
            Welcome to <strong className="text-gold-light font-semibold">{SITE.name}</strong> — your
            destination for fine fabrics, ready-made garments, custom promotional textile printing,
            curated fashion accessories, and everyday beauty essentials.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <Link to="/products" className="btn-gold">
              Shop Now
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/textiles-fabrics" className="btn-outline-gold">
              Explore Products
            </Link>
          </motion.div>
        </div>

        {/* Right: Floating 3D Perspective Preview Stack (Desktop/Tablet) */}
        <div className="hidden lg:block lg:col-span-5 perspective-1000">
          <div
            ref={cardsRef}
            className="relative h-[420px] preserve-3d transition-transform duration-300 ease-out will-change-transform"
          >
            {/* Card 1: Textiles */}
            <Link
              to="/textiles-fabrics"
              className="group absolute top-2 left-4 w-56 rounded-sm overflow-hidden border border-gold/45 bg-matte/85 shadow-luxury backdrop-blur-sm animate-floatSlow"
              style={{ transform: 'translateZ(35px)' }}
            >
              <img
                src="/images/silk.jpg"
                alt="Silk & premium fabrics"
                className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="p-3.5">
                <p className="font-nav text-[10px] uppercase tracking-[0.18em] text-gold">Textiles</p>
                <p className="font-heading font-semibold text-sm text-ivory mt-0.5">
                  Silk &amp; Cotton Fabrics
                </p>
              </div>
            </Link>

            {/* Card 2: Fashion Accessories */}
            <Link
              to="/fashion-accessories"
              className="group absolute top-28 right-0 w-52 rounded-sm overflow-hidden border border-gold/45 bg-matte/85 shadow-luxury backdrop-blur-sm"
              style={{ transform: 'translateZ(65px)' }}
            >
              <img
                src="/images/handbag.jpg"
                alt="Fashion handbags and jewelry"
                className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="p-3">
                <p className="font-nav text-[10px] uppercase tracking-[0.18em] text-gold">Accessories</p>
                <p className="font-heading font-semibold text-sm text-ivory mt-0.5">
                  Handbags &amp; Jewelry
                </p>
              </div>
            </Link>

            {/* Card 3: Cosmetics */}
            <Link
              to="/cosmetics-beauty"
              className="group absolute bottom-2 left-16 w-52 rounded-sm overflow-hidden border border-gold/45 bg-matte/85 shadow-luxury backdrop-blur-sm"
              style={{ transform: 'translateZ(50px)' }}
            >
              <img
                src="/images/lipstick.jpg"
                alt="Cosmetics and beauty collection"
                className="w-full h-32 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="p-3">
                <p className="font-nav text-[10px] uppercase tracking-[0.18em] text-gold">Cosmetics</p>
                <p className="font-heading font-semibold text-sm text-ivory mt-0.5">
                  Skincare &amp; Beauty
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
