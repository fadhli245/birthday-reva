import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';

export default function HeroSection() {
  const scrollToJourney = () => {
    const el = document.getElementById('our-journey');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[92svh] flex-col items-center justify-center px-6 pt-24 pb-16 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="mx-auto max-w-4xl"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#D6B77A]/35 bg-[#241638]/55 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[#D6B77A] backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-[#F3B8D0]" />
          {SITE_CONTENT.hero.badge}
        </span>

        <h1 className="mt-6 font-serif text-5xl font-semibold leading-[0.95] tracking-tight text-[#FFF8F2] sm:text-7xl md:text-8xl">
          {SITE_CONTENT.hero.titleTop}
          <span className="mt-2 block font-script text-5xl font-normal text-[#F3B8D0] sm:text-7xl">
            {SITE_CONTENT.hero.titleBottom}
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#A99BCB] sm:text-lg">
          {SITE_CONTENT.subtitle}
        </p>

        <button
          type="button"
          onClick={scrollToJourney}
          className="mt-10 inline-flex items-center gap-2 rounded-full border border-[#F3B8D0]/40 bg-[#241638]/65 px-6 py-3 text-sm font-medium text-[#FFF8F2] backdrop-blur-md transition hover:border-[#D6B77A] hover:bg-[#241638]"
        >
          <span>{SITE_CONTENT.hero.cta}</span>
          <ChevronDown className="h-4 w-4 text-[#D6B77A]" />
        </button>
      </motion.div>
    </section>
  );
}
