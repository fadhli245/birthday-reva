import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Feather, Heart, ScrollText } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';

export default function AgreementSection() {
  const [checkedMap, setCheckedMap] = useState({});
  const [signed, setSigned] = useState(false);

  const toggleClause = (num) => {
    setCheckedMap((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  return (
    <section id="our-agreement" className="relative z-10 mx-auto max-w-4xl px-5 py-24 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="paper-texture relative overflow-hidden rounded-3xl border-2 border-[#D6B77A]/55 p-6 text-[#241638] shadow-[0_25px_70px_rgba(0,0,0,0.55)] sm:p-12"
      >
        {/* Decorative champagne gold corner seal */}
        <div className="pointer-events-none absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#D6B77A]/50 text-[#B8894D] sm:right-8 sm:top-8">
          <Heart className="h-5 w-5 fill-[#F3B8D0]/60 text-[#B86275]" />
        </div>

        <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#8E6F47]">
          <ScrollText className="h-3.5 w-3.5" />
          <span>{SITE_CONTENT.agreement.eyebrow}</span>
        </div>

        <h2 className="mt-2 font-serif text-4xl font-semibold text-[#241638] sm:text-5xl">
          {SITE_CONTENT.agreement.title}
        </h2>
        <p className="mt-1 font-serif text-xl italic text-[#7B527A]">
          {SITE_CONTENT.agreement.subtitle}
        </p>
        <p className="mt-2 text-xs text-[#6E5C75]">
          {SITE_CONTENT.agreement.hint}
        </p>

        {/* Clauses */}
        <div className="mt-8 divide-y divide-[#D6B77A]/30 border-y border-[#D6B77A]/30">
          {SITE_CONTENT.agreement.clauses.map((clause, index) => {
            const isChecked = !!checkedMap[clause.num];
            return (
              <motion.button
                key={clause.num}
                type="button"
                onClick={() => toggleClause(clause.num)}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="flex w-full items-center gap-4 py-4 text-left transition hover:bg-[#D6B77A]/10 sm:py-5"
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all ${
                    isChecked
                      ? 'border-[#B86275] bg-[#B86275] text-white'
                      : 'border-[#B8894D]/60 bg-white/70 text-[#8E6F47]'
                  }`}
                >
                  {isChecked ? <Check className="h-4 w-4" /> : <span className="text-[11px] font-semibold">{clause.num}</span>}
                </span>

                <span className="flex-1 text-sm font-medium leading-relaxed text-[#241638] sm:text-base">
                  <strong className="mr-2 font-serif text-lg text-[#8E6F47]">{clause.num}.</strong>
                  {clause.text}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Footer note & handwriting signature */}
        <div className="mt-8 flex flex-col items-center justify-between gap-6 sm:flex-row">
          <p className="max-w-sm text-center font-serif text-base italic text-[#5B4863] sm:text-left">
            “{SITE_CONTENT.agreement.footerNote}”
          </p>

          <div className="flex flex-col items-center sm:items-end">
            <button
              type="button"
              onClick={() => setSigned(true)}
              className="inline-flex items-center gap-2 rounded-full border border-[#D6B77A] bg-[#241638] px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-[#FFF8F2] shadow-md transition hover:bg-[#382157]"
            >
              <Feather className="h-3.5 w-3.5 text-[#D6B77A]" />
              <span>{signed ? 'Resmi Ditandatangani' : 'Tanda Tangan Bareng'}</span>
            </button>

            <motion.div
              initial={false}
              animate={signed ? { opacity: 1, scale: 1 } : { opacity: 0.65, scale: 0.98 }}
              transition={{ duration: 0.5 }}
              className="mt-3 border-b-2 border-[#D6B77A]/60 pb-1 font-script text-3xl text-[#8F4362] sm:text-4xl"
            >
              {SITE_CONTENT.agreement.signature}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
