import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Volume2, ArrowRight } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';

export default function OpeningScreen({ onEnter, reducedMotion }) {
  const [step, setStep] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setStep(4);
      return undefined;
    }

    const timers = [
      setTimeout(() => setStep(1), 500),
      setTimeout(() => setStep(2), 1800),
      setTimeout(() => setStep(3), 2900),
      setTimeout(() => setStep(4), 3800),
    ];
    return () => timers.forEach(clearTimeout);
  }, [reducedMotion]);

  const handleEnter = () => {
    if (exiting) return;
    setExiting(true);
    onEnter();
  };

  return (
    <AnimatePresence>
      <motion.section
        aria-label="Halaman Pembuka"
        initial={{ opacity: 1 }}
        animate={exiting ? { opacity: 0, scale: reducedMotion ? 1 : 1.08 } : { opacity: 1, scale: 1 }}
        transition={{ duration: reducedMotion ? 0.15 : 0.85, ease: 'easeInOut' }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#090B1D]/55 px-6 text-center"
      >
        <div
          className="pointer-events-none absolute h-[420px] w-[420px] rounded-full opacity-35 blur-[120px]"
          style={{
            background:
              'radial-gradient(circle, rgba(243,184,208,0.45) 0%, rgba(36,22,56,0.75) 55%, transparent 75%)',
          }}
        />
        <div className="pointer-events-none absolute inset-x-0 top-[18%] mx-auto h-px max-w-3xl bg-gradient-to-r from-transparent via-[#D6B77A]/20 to-transparent" />

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={step >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.9 }}
            className="font-serif text-xl italic leading-relaxed text-[#FFF8F2]/90 sm:text-2xl md:text-3xl"
          >
            {SITE_CONTENT.opening.quote}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={step >= 2 ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.9 }}
            className="mt-8 sm:mt-10"
          >
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D6B77A]/35 bg-[#241638]/60 px-4 py-1 text-[11px] uppercase tracking-[0.22em] text-[#D6B77A]">
              <Sparkles className="h-3.5 w-3.5" />
              {SITE_CONTENT.opening.badge}
            </span>
            <h1
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#F3B8D0] sm:text-5xl md:text-6xl"
              style={{ textShadow: '0 0 48px rgba(243, 184, 208, 0.42)' }}
            >
              {SITE_CONTENT.opening.headline}
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={step >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.8 }}
            className="mt-4 font-serif text-lg italic text-[#A99BCB] sm:text-2xl"
          >
            {SITE_CONTENT.opening.subline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={step >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.8 }}
            className="mt-9 flex flex-col items-center gap-4"
          >
            <button
              type="button"
              onClick={handleEnter}
              className="group inline-flex items-center gap-3 rounded-full border border-[#D6B77A]/55 bg-gradient-to-r from-[#241638]/90 via-[#382157]/90 to-[#241638]/90 px-7 py-3.5 text-sm font-medium tracking-wide text-[#FFF8F2] shadow-[0_0_32px_rgba(243,184,208,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F3B8D0] hover:shadow-[0_0_42px_rgba(243,184,208,0.45)] focus:outline-none focus:ring-2 focus:ring-[#D6B77A]"
            >
              <span>{SITE_CONTENT.opening.cta}</span>
              <ArrowRight className="h-4 w-4 text-[#D6B77A] transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <p className="inline-flex items-center gap-2 text-xs text-[#A99BCB]/85">
              <Volume2 className="h-3.5 w-3.5 text-[#D6B77A]" />
              <span>{SITE_CONTENT.opening.soundHint}</span>
            </p>
            <button
              type="button"
              onClick={onEnter}
              className="min-h-11 rounded-full px-4 text-xs text-[#A99BCB] underline decoration-white/20 underline-offset-4 transition hover:text-[#FFF8F2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B77A]"
            >
              Lewati intro
            </button>
          </motion.div>
        </div>
      </motion.section>
    </AnimatePresence>
  );
}
