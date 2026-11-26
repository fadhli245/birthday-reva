import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MailOpen, Sparkles, Eye } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';

export default function LoveLetterSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [visibleLines, setVisibleLines] = useState(0);

  const paragraphs = SITE_CONTENT.letter.body.split('\n\n');

  useEffect(() => {
    if (!isOpen) {
      setVisibleLines(0);
      return undefined;
    }

    const timer = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev >= paragraphs.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 320);

    return () => clearInterval(timer);
  }, [isOpen, paragraphs.length]);

  return (
    <section id="love-letter" className="relative z-10 mx-auto max-w-4xl px-5 py-24 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#D6B77A]">
          <Mail className="h-3.5 w-3.5 text-[#F3B8D0]" />
          {SITE_CONTENT.letter.eyebrow}
        </span>

        <h2 className="mt-3 font-serif text-4xl font-semibold text-[#FFF8F2] sm:text-5xl md:text-6xl">
          {SITE_CONTENT.letter.title}
        </h2>

        <p className="mt-3 text-sm text-[#A99BCB]">
          {SITE_CONTENT.letter.subtitle}
        </p>
      </motion.div>

      <div className="mt-12 flex flex-col items-center">
        {!isOpen ? (
          <motion.button
            type="button"
            onClick={() => setIsOpen(true)}
            whileHover={{ scale: 1.04, y: -4 }}
            whileTap={{ scale: 0.98 }}
            aria-label="Buka amplop surat dari Fadhli"
            className="animate-float-slow group relative flex h-56 w-80 max-w-full flex-col items-center justify-center rounded-3xl border border-[#D6B77A]/55 bg-gradient-to-br from-[#2B1944] via-[#1C1233] to-[#241638] p-6 shadow-[0_22px_60px_rgba(243,184,208,0.2)]"
          >
            {/* Glowing aura */}
            <div className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-r from-[#F3B8D0]/25 via-[#D6B77A]/20 to-[#A99BCB]/25 opacity-60 blur-xl transition-opacity group-hover:opacity-100" />

            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#F3B8D0]/45 bg-[#F3B8D0]/15 text-[#F3B8D0]">
              <Mail className="h-8 w-8" />
            </div>

            <span className="mt-4 font-serif text-2xl italic text-[#FFF8F2]">
              Untuk Reva ❤️
            </span>
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#D6B77A]/50 bg-[#D6B77A]/15 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#D6B77A]">
              <Sparkles className="h-3.5 w-3.5" />
              {SITE_CONTENT.letter.openButton}
            </span>
          </motion.button>
        ) : (
          <AnimatePresence>
            <motion.article
              initial={{ opacity: 0, y: 36, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="paper-texture relative w-full rounded-3xl border-2 border-[#D6B77A]/50 p-6 text-[#241638] shadow-[0_28px_80px_rgba(0,0,0,0.65)] sm:p-12"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#D6B77A]/30 pb-4">
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8E6F47]">
                  <MailOpen className="h-4 w-4 text-[#B86275]" />
                  <span>Surat Kecil dari Fadhli</span>
                </div>

                <div className="flex items-center gap-2">
                  {visibleLines < paragraphs.length && (
                    <button
                      type="button"
                      onClick={() => setVisibleLines(paragraphs.length)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#D6B77A]/60 bg-white/70 px-3 py-1 text-xs font-medium text-[#241638] transition hover:bg-white"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Tampilkan semua
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="rounded-full border border-[#241638]/20 px-3 py-1 text-xs text-[#5B4863] transition hover:bg-[#241638]/5"
                  >
                    Lipat kembali
                  </button>
                </div>
              </div>

              <div className="space-y-4 font-serif text-lg leading-relaxed text-[#2B1D38] sm:text-xl sm:leading-relaxed">
                {paragraphs.slice(0, visibleLines).map((para, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                    className={
                      i === paragraphs.length - 1
                        ? 'pt-2 font-script text-3xl text-[#8F4362] sm:text-4xl'
                        : i === 0
                        ? 'text-2xl font-semibold italic text-[#7B3D5B]'
                        : ''
                    }
                  >
                    {para}
                  </motion.p>
                ))}
              </div>
            </motion.article>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
