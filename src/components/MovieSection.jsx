import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Film, Play, Pause } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';

export default function MovieSection({ onVideoPlay }) {
  const videoRef = useRef(null);
  const [hasVideo, setHasVideo] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(SITE_CONTENT.movie.src, { method: 'HEAD' })
      .then((res) => {
        if (active && !res.ok) setHasVideo(false);
      })
      .catch(() => {
        if (active) setHasVideo(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  return (
    <section id="movie" className="relative z-10 mx-auto max-w-5xl px-5 py-20 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#D6B77A]">
          <Film className="h-3.5 w-3.5 text-[#F3B8D0]" />
          {SITE_CONTENT.movie.eyebrow}
        </span>

        <h2 className="mt-3 font-serif text-4xl font-semibold text-[#FFF8F2] sm:text-5xl">
          {SITE_CONTENT.movie.title}
        </h2>

        <p className="mx-auto mt-3 max-w-lg text-sm text-[#A99BCB]">
          {SITE_CONTENT.movie.subtitle}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75 }}
        className="mt-10 overflow-hidden rounded-3xl border border-[#D6B77A]/35 bg-[#090B1D] p-2 shadow-[0_24px_70px_rgba(0,0,0,0.6)]"
      >
        {hasVideo ? (
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
            <video
              ref={videoRef}
              src={SITE_CONTENT.movie.src}
              poster={SITE_CONTENT.movie.poster}
              controls
              playsInline
              preload="metadata"
              onPlay={() => {
                setIsPlaying(true);
                if (onVideoPlay) onVideoPlay();
              }}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onError={() => setHasVideo(false)}
              className="h-full w-full object-contain"
            />
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Jeda video' : 'Putar video'}
              className="absolute bottom-14 right-4 hidden items-center gap-1.5 rounded-full border border-white/25 bg-[#090B1D]/75 px-3.5 py-1.5 text-xs text-[#FFF8F2] backdrop-blur-md transition hover:border-[#F3B8D0] sm:inline-flex"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
          </div>
        ) : (
          <div className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#161029] p-6 text-center">
            <img
              src={SITE_CONTENT.movie.poster}
              alt="Poster video kenangan"
              className="absolute inset-0 h-full w-full object-cover opacity-25 blur-sm"
            />
            <div className="relative z-10 max-w-md rounded-2xl border border-white/15 bg-[#090B1D]/80 p-5 backdrop-blur-md">
              <Film className="mx-auto mb-2 h-7 w-7 text-[#D6B77A]" />
              <p className="text-sm text-[#FFF8F2]/90">
                {SITE_CONTENT.movie.missingHint}
              </p>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
