import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';

export default function AboutRevaSection() {
  return (
    <section id="about-you" className="relative z-10 mx-auto max-w-5xl px-5 py-24 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#D6B77A]">
          <Heart className="h-3.5 w-3.5 text-[#F3B8D0]" />
          {SITE_CONTENT.about.eyebrow}
        </span>

        <h2 className="mt-3 font-serif text-4xl font-semibold text-[#FFF8F2] sm:text-5xl md:text-6xl">
          {SITE_CONTENT.about.title}
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm text-[#A99BCB] sm:text-base">
          {SITE_CONTENT.about.subtitle}
        </p>
      </motion.div>

      <div className="mt-14 space-y-10">
        {SITE_CONTENT.about.stories.map((item, idx) => {
          const isReverse = idx % 2 === 1;
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className={`grid items-center gap-6 rounded-3xl border border-white/10 bg-[#241638]/40 p-5 shadow-[0_18px_48px_rgba(0,0,0,0.35)] backdrop-blur-md sm:p-8 md:grid-cols-12 ${
                isReverse ? 'md:text-right' : ''
              }`}
            >
              {/* Photo framing without cropping faces */}
              <div
                className={`md:col-span-5 ${
                  isReverse ? 'md:order-2' : 'md:order-1'
                }`}
              >
                <div className="overflow-hidden rounded-2xl border border-[#D6B77A]/30 bg-[#090B1D]/80 p-2 shadow-inner">
                  <img
                    src={item.photo}
                    alt={item.photoAlt}
                    loading="lazy"
                    decoding="async"
                    className="max-h-[300px] w-full rounded-xl object-contain"
                  />
                </div>
              </div>

              {/* Storytelling copy */}
              <div
                className={`md:col-span-7 ${
                  isReverse ? 'md:order-1' : 'md:order-2'
                }`}
              >
                <div
                  className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D6B77A] ${
                    isReverse ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#F3B8D0]" />
                  <span>0{idx + 1}</span>
                </div>

                <h3 className="mt-2 font-serif text-2xl font-medium text-[#F3B8D0] sm:text-3xl">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#FFF8F2]/90 sm:text-base sm:leading-loose">
                  {item.text}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
