import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarHeart, ChevronLeft, ChevronRight, X, Sparkles } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { relationshipDuration } from '../utils/calendar';

const UNIT_LABELS = ['Tahun', 'Bulan', 'Hari', 'Jam', 'Menit', 'Detik'];

export default function JourneySection() {
  const [duration, setDuration] = useState(() =>
    relationshipDuration(new Date(SITE_CONTENT.relationshipStart), new Date())
  );
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const touchStartX = useRef(0);

  useEffect(() => {
    const start = new Date(SITE_CONTENT.relationshipStart);
    const update = () => setDuration(relationshipDuration(start, new Date()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const photos = SITE_CONTENT.photos;

  const openLightbox = (idx) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const prevPhoto = () =>
    setLightboxIndex((prev) => (prev - 1 + photos.length) % photos.length);
  const nextPhoto = () =>
    setLightboxIndex((prev) => (prev + 1) % photos.length);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevPhoto();
      if (e.key === 'ArrowRight') nextPhoto();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const sizeClass = (size) => {
    if (size === 'large') return 'col-span-2 sm:col-span-2 lg:col-span-2';
    if (size === 'medium') return 'sm:col-span-1 lg:col-span-1';
    return 'sm:col-span-1 lg:col-span-1';
  };

  return (
    <section id="our-journey" className="relative z-10 mx-auto max-w-6xl px-5 py-24 sm:px-8">
      {/* Relationship Counter */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#D6B77A]">
          <CalendarHeart className="h-3.5 w-3.5 text-[#F3B8D0]" />
          {SITE_CONTENT.journey.eyebrow}
        </span>

        <h2 className="mt-3 font-serif text-4xl font-semibold text-[#FFF8F2] sm:text-5xl md:text-6xl">
          {SITE_CONTENT.journey.title}
        </h2>

        <p className="mx-auto mt-3 max-w-2xl font-serif text-lg italic leading-relaxed text-[#F3B8D0] sm:text-xl">
          {SITE_CONTENT.journey.subtitle}
        </p>

        {/* Live Counter Grid */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
          {duration.map((value, idx) => (
            <div
              key={UNIT_LABELS[idx]}
              className="rounded-2xl border border-white/15 bg-[#241638]/55 px-3 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.3)] backdrop-blur-md"
            >
              <div className="font-serif text-3xl font-semibold text-[#D6B77A] sm:text-4xl">
                {String(value).padStart(2, '0')}
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#A99BCB]">
                {UNIT_LABELS[idx]}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Connector Line */}
      <div className="mx-auto my-14 flex flex-col items-center">
        <div className="h-14 w-px bg-gradient-to-b from-[#D6B77A]/60 via-[#F3B8D0]/60 to-transparent" />
        <Sparkles className="my-2 h-4 w-4 text-[#D6B77A]" />
        <div className="h-10 w-px bg-gradient-to-b from-[#F3B8D0]/50 to-transparent" />
      </div>

      {/* Scrapbook Polaroid Gallery */}
      <div className="mb-10 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <span className="text-[11px] uppercase tracking-[0.24em] text-[#D6B77A]">
            {SITE_CONTENT.journey.galleryEyebrow}
          </span>
          <h3 className="mt-1 font-serif text-3xl font-semibold text-[#FFF8F2] sm:text-4xl">
            {SITE_CONTENT.journey.galleryTitle}
          </h3>
        </div>
        <p className="max-w-sm text-sm text-[#A99BCB]">
          {SITE_CONTENT.journey.galleryHint}
        </p>
      </div>

      {/* Scrapbook Mixed-Size Polaroid Layout */}
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {photos.map((photo, index) => (
          <motion.figure
            key={photo.id}
            initial={{ opacity: 0, y: 28, rotate: photo.tilt }}
            whileInView={{ opacity: 1, y: 0, rotate: photo.tilt }}
            whileHover={{ y: -6, rotate: 0, scale: 1.02 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: (index % 4) * 0.06 }}
            onClick={() => openLightbox(index)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLightbox(index);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`Buka foto ${photo.id}: ${photo.caption}`}
            className={`scrapbook-photo group relative cursor-pointer rounded-sm bg-[#FBF6EE] p-2 pb-4 text-[#241638] shadow-[0_18px_45px_rgba(0,0,0,0.55)] ring-1 ring-[#D6B77A]/30 transition-shadow hover:shadow-[0_0_35px_rgba(243,184,208,0.35)] sm:p-3 sm:pb-5 ${sizeClass(
              photo.size
            )}`}
          >
            {/* Soft glow aura behind polaroid */}
            <div className="pointer-events-none absolute -inset-1 -z-10 rounded-lg bg-gradient-to-tr from-[#F3B8D0]/20 via-transparent to-[#D6B77A]/20 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />

            <div className="flex w-full items-center justify-center overflow-hidden rounded-[2px] bg-[#19112A]">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="max-h-[380px] w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>

            <figcaption className="mt-3 px-1 text-center font-serif text-lg italic leading-snug text-[#241638]">
              {photo.caption}
            </figcaption>
            <span className="mt-1 block text-center text-[10px] uppercase tracking-[0.2em] text-[#7D698B]">
              #{String(photo.id).padStart(2, '0')}
            </span>
          </motion.figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            onTouchStart={(e) => {
              touchStartX.current = e.changedTouches[0].screenX;
            }}
            onTouchEnd={(e) => {
              const dx = e.changedTouches[0].screenX - touchStartX.current;
              if (Math.abs(dx) > 45) {
                if (dx < 0) nextPhoto();
                else prevPhoto();
              }
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#090B1D]/92 p-4 backdrop-blur-lg"
            role="dialog"
            aria-modal="true"
            aria-label="Galeri foto ukuran besar"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Tutup galeri"
              className="absolute right-4 top-4 rounded-full border border-white/20 bg-white/10 p-2.5 text-[#FFF8F2] transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              aria-label="Foto sebelumnya"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#241638]/80 p-2.5 text-[#D6B77A] transition hover:bg-[#241638] sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={photos[lightboxIndex].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl rounded-lg bg-[#FBF6EE] p-3 pb-5 text-[#241638] shadow-2xl sm:p-4"
            >
              <img
                src={photos[lightboxIndex].src}
                alt={photos[lightboxIndex].alt}
                className="max-h-[72dvh] w-full rounded bg-[#140D24] object-contain"
              />
              <p className="mt-3 text-center font-serif text-xl italic text-[#241638]">
                {photos[lightboxIndex].caption}
              </p>
              <p className="mt-1 text-center text-xs text-[#7D698B]">
                {lightboxIndex + 1} / {photos.length}
              </p>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              aria-label="Foto berikutnya"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-[#241638]/80 p-2.5 text-[#D6B77A] transition hover:bg-[#241638] sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
