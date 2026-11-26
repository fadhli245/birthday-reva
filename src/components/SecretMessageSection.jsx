import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Unlock, Sparkles, Heart } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';

export default function SecretMessageSection() {
  const [answer, setAnswer] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [hintIndex, setHintIndex] = useState(-1);

  const handleSubmit = (e) => {
    e.preventDefault();
    const normalized = answer.trim().toLowerCase().replace(/\s+/g, '');
    const isCorrect = SITE_CONTENT.secret.validAnswers.some(
      (valid) => valid.toLowerCase().replace(/\s+/g, '') === normalized
    );

    if (isCorrect) {
      setUnlocked(true);
      setHintIndex(-1);
    } else {
      setHintIndex((prev) => prev + 1);
    }
  };

  return (
    <section id="secret" className="relative z-10 mx-auto max-w-3xl px-5 py-20 text-center sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="rounded-3xl border border-[#D6B77A]/30 bg-[#241638]/45 p-7 shadow-[0_20px_50px_rgba(0,0,0,0.4)] backdrop-blur-md sm:p-10"
      >
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#D6B77A]">
          {unlocked ? <Unlock className="h-3.5 w-3.5 text-[#F3B8D0]" /> : <Lock className="h-3.5 w-3.5 text-[#F3B8D0]" />}
          {SITE_CONTENT.secret.eyebrow}
        </span>

        <h3 className="mt-3 font-serif text-3xl font-semibold text-[#FFF8F2] sm:text-4xl">
          {SITE_CONTENT.secret.title}
        </h3>

        <p className="mt-3 text-base text-[#F3B8D0]">
          {SITE_CONTENT.secret.question}
        </p>

        {!unlocked ? (
          <form onSubmit={handleSubmit} className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row">
            <label htmlFor="secret-answer-input" className="sr-only">
              Jawaban pertanyaan rahasia
            </label>
            <input
              id="secret-answer-input"
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Tulis jawabanmu di sini..."
              autoComplete="off"
              className="flex-1 rounded-full border border-white/20 bg-[#090B1D]/75 px-5 py-3 text-sm text-[#FFF8F2] placeholder-[#A99BCB]/60 focus:border-[#D6B77A] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-gradient-to-r from-[#F3B8D0] to-[#D6B77A] px-6 py-3 text-sm font-semibold text-[#090B1D] shadow-lg transition hover:opacity-95"
            >
              Buka Pesan
            </button>
          </form>
        ) : null}

        <AnimatePresence mode="wait">
          {hintIndex >= 0 && !unlocked && (
            <motion.p
              key={`hint-${hintIndex}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4 text-sm italic text-[#D6B77A]"
            >
              {SITE_CONTENT.secret.hints[hintIndex % SITE_CONTENT.secret.hints.length]}
            </motion.p>
          )}

          {unlocked && (
            <motion.div
              key="secret-unlocked"
              initial={{ opacity: 0, y: 12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="mt-6 rounded-2xl border border-[#F3B8D0]/45 bg-[#090B1D]/75 p-6"
            >
              <p className="inline-flex items-center gap-2 text-sm text-[#D6B77A]">
                <Sparkles className="h-4 w-4 text-[#F3B8D0]" />
                {SITE_CONTENT.secret.successLead}
              </p>
              <p className="mt-4 font-serif text-2xl italic leading-relaxed text-[#F3B8D0]">
                {SITE_CONTENT.secret.hiddenMessage}
              </p>
              <Heart className="mx-auto mt-4 h-5 w-5 fill-[#F3B8D0] text-[#F3B8D0]" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
