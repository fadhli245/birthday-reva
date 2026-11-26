import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Star, Smile, Sun, Moon } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';

const ICONS = [Heart, Sparkles, Star, Smile, Sun, Moon];

export default function ReasonsSection() {
  const [flipped, setFlipped] = useState({});

  const toggleCard = (idx) => {
    setFlipped((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const openedCount = Object.values(flipped).filter(Boolean).length;

  return (
    <section id="reasons" className="relative z-10 mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#D6B77A]">
          <Sparkles className="h-3.5 w-3.5 text-[#F3B8D0]" />
          {SITE_CONTENT.reasons.eyebrow}
        </span>

        <h2 className="mt-3 font-serif text-4xl font-semibold text-[#FFF8F2] sm:text-5xl md:text-6xl">
          {SITE_CONTENT.reasons.title}
        </h2>

        <p className="mx-auto mt-3 max-w-xl text-sm text-[#A99BCB] sm:text-base">
          {SITE_CONTENT.reasons.subtitle}
        </p>

        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D6B77A]/35 bg-[#241638]/60 px-4 py-1.5 text-xs font-medium text-[#D6B77A]">
          <Heart className="h-3.5 w-3.5 fill-[#F3B8D0] text-[#F3B8D0]" />
          <span>{openedCount} / {SITE_CONTENT.reasons.items.length} kartu terbuka</span>
        </div>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SITE_CONTENT.reasons.items.map((text, idx) => {
          const isFlipped = !!flipped[idx];
          const IconComponent = ICONS[idx % ICONS.length];

          return (
            <motion.button
              key={idx}
              type="button"
              onClick={() => toggleCard(idx)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: (idx % 4) * 0.06 }}
              aria-label={`Kartu alasan nomor ${idx + 1}`}
              aria-pressed={isFlipped}
              className="perspective-1000 group relative h-52 w-full text-left focus:outline-none sm:h-56"
            >
              <div
                className={`preserve-3d relative h-full w-full transition-transform duration-500 ${
                  isFlipped ? 'rotate-y-180' : 'group-hover:-translate-y-1'
                }`}
              >
                {/* Front */}
                <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#D6B77A]/35 bg-gradient-to-br from-[#241638]/90 to-[#130D26]/95 p-4 text-center shadow-[0_12px_30px_rgba(0,0,0,0.4)]">
                  <IconComponent className="mb-2 h-5 w-5 text-[#F3B8D0]/85 transition-transform duration-300 group-hover:scale-110" />
                  <span className="font-serif text-4xl font-semibold text-[#D6B77A]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#A99BCB]">
                    Ketuk untuk buka
                  </span>
                </div>

                {/* Back */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#F3B8D0]/45 bg-gradient-to-br from-[#351F52] to-[#1D1233] p-4 text-center shadow-[0_14px_35px_rgba(243,184,208,0.2)]">
                  <span className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D6B77A]">
                    Alasan #{idx + 1}
                  </span>
                  <p className="text-xs leading-relaxed text-[#FFF8F2] sm:text-[13px]">
                    {text || 'Alasan ini aku simpan untuk diisi nanti.'}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
