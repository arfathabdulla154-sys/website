import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { SITE } from '../config/site';
import { hasSeenIntroThisSession, markIntroSeenThisSession } from '../lib/storage';

const PARTICLES = [
  { left: '18%', top: '62%', delay: '0.1s', size: 3 },
  { left: '28%', top: '40%', delay: '0.5s', size: 2 },
  { left: '41%', top: '68%', delay: '0.3s', size: 4 },
  { left: '53%', top: '34%', delay: '0.7s', size: 2.5 },
  { left: '64%', top: '64%', delay: '0.2s', size: 3.5 },
  { left: '74%', top: '44%', delay: '0.6s', size: 2 },
  { left: '82%', top: '58%', delay: '0.4s', size: 3 },
  { left: '35%', top: '52%', delay: '0.9s', size: 2 },
];

/**
 * Short, non-blocking cinematic logo reveal shown once per browsing session.
 * Uses the official logo-mark asset untouched, respects prefers-reduced-motion,
 * and overlays softly so initial HTML remains crawlable immediately.
 */
export function IntroAnimation() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || hasSeenIntroThisSession()) {
      markIntroSeenThisSession();
      return;
    }
    markIntroSeenThisSession();
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 1100);
    return () => window.clearTimeout(timer);
  }, []);

  const dismiss = () => setVisible(false);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="presentation"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-matte overflow-hidden select-none"
        >
          {/* Ambient center gold glow */}
          <motion.div
            initial={{ opacity: 0, scale: 0.65 }}
            animate={{ opacity: [0, 0.7, 0.45], scale: [0.65, 1.15, 1.05] }}
            transition={{ duration: 1.9, ease: 'easeOut' }}
            className="pointer-events-none absolute w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(214,181,109,0.28) 0%, rgba(198,161,91,0.08) 42%, rgba(21,21,21,0) 72%)',
            }}
          />

          {/* Sparse drifting gold particles */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {PARTICLES.map((p, idx) => (
              <span
                key={idx}
                className="absolute rounded-full bg-gold-light/70 animate-particleDrift"
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                  animationDelay: p.delay,
                  boxShadow: '0 0 10px rgba(229,210,160,0.65)',
                }}
              />
            ))}
          </div>

          {/* Official logo crest with golden light sweep */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden p-3"
          >
            <img
              src={SITE.logoMark}
              alt=""
              width={112}
              height={112}
              className="w-24 sm:w-28 h-auto object-contain drop-shadow-[0_0_24px_rgba(214,181,109,0.35)]"
            />
            <motion.span
              initial={{ x: '-140%' }}
              animate={{ x: '220%' }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
              className="pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-gold-light/65 to-transparent skew-x-[-20deg] mix-blend-screen"
            />
          </motion.div>

          {/* Brand wordmark reveal */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative mt-4 text-center px-6"
          >
            <p className="font-heading font-bold text-lg sm:text-2xl tracking-[0.2em] text-gold-sheen uppercase">
              {SITE.name}
            </p>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.4, delay: 0.32, ease: 'easeOut' }}
              className="mx-auto my-3 h-px w-40 bg-gradient-to-r from-transparent via-gold to-transparent"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.85 }}
              transition={{ duration: 0.35, delay: 0.42 }}
              className="font-nav text-[11px] sm:text-xs tracking-[0.26em] uppercase text-ivory/80"
            >
              {SITE.tagline}
            </motion.p>
          </motion.div>

          <button
            type="button"
            onClick={dismiss}
            className="absolute bottom-7 right-7 font-nav text-[11px] uppercase tracking-[0.2em] text-ivory/50 hover:text-gold transition-colors"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
