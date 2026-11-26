import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw, Heart } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';

const TOTAL_CANDLES = 20;

export default function BirthdayFinaleSection({ reducedMotion }) {
  const [wished, setWished] = useState(false);
  const [extinguishedCount, setExtinguishedCount] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState([]);
  const canvasRef = useRef(null);

  // Extinguish all 20 candles sequentially when wished
  useEffect(() => {
    if (!wished) {
      setExtinguishedCount(0);
      setShowMessage(false);
      return undefined;
    }

    const delayPerCandle = reducedMotion ? 10 : 75;
    const timers = Array.from({ length: TOTAL_CANDLES }, (_, i) =>
      setTimeout(() => setExtinguishedCount(i + 1), (i + 1) * delayPerCandle)
    );

    const msgTimer = setTimeout(
      () => setShowMessage(true),
      reducedMotion ? 200 : TOTAL_CANDLES * delayPerCandle + 450
    );

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(msgTimer);
    };
  }, [wished, reducedMotion]);

  // Spawn floating hearts when celebration starts
  useEffect(() => {
    if (!wished || reducedMotion) {
      setFloatingHearts([]);
      return undefined;
    }

    const hearts = Array.from({ length: 16 }, (_, i) => ({
      id: i,
      left: 6 + Math.random() * 88,
      delay: Math.random() * 2.5,
      duration: 3.5 + Math.random() * 2.5,
      size: 14 + Math.random() * 14,
    }));
    setFloatingHearts(hearts);
    return undefined;
  }, [wished, reducedMotion]);

  // Fireworks + confetti canvas
  useEffect(() => {
    if (!wished || reducedMotion) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animId;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const palette = ['#F3B8D0', '#D6B77A', '#A99BCB', '#FFF8F2', '#FF8FB8'];
    const particles = [];
    const startedAt = performance.now();

    const spawnBurst = (cx, cy) => {
      for (let i = 0; i < 32; i += 1) {
        const angle = (Math.PI * 2 * i) / 32 + Math.random() * 0.16;
        const speed = 1.6 + Math.random() * 4.2;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          size: 2 + Math.random() * 2.5,
          color: palette[i % palette.length],
          isConfetti: i % 3 === 0,
        });
      }
    };

    const burstTimers = [
      setTimeout(() => spawnBurst(canvas.width * 0.3, canvas.height * 0.32), 450),
      setTimeout(() => spawnBurst(canvas.width * 0.7, canvas.height * 0.28), 1350),
      setTimeout(() => spawnBurst(canvas.width * 0.5, canvas.height * 0.22), 2350),
    ];

    const render = () => {
      if (performance.now() - startedAt > 6000) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045; // gravity
        p.alpha -= 0.011;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        if (p.isConfetti) {
          ctx.fillRect(p.x, p.y, p.size * 2, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };
    render();

    return () => {
      burstTimers.forEach(clearTimeout);
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [wished, reducedMotion]);

  return (
    <section
      id="birthday"
      className={`relative z-10 overflow-hidden px-5 py-28 text-center transition-colors duration-1000 sm:px-8 ${
        wished
          ? 'bg-gradient-to-b from-transparent via-[#241638]/55 to-[#381E4C]/55'
          : ''
      }`}
    >
      {/* Fireworks Canvas */}
      {wished && !reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 h-full w-full"
        />
      )}

      {/* Floating Hearts */}
      {wished && !reducedMotion && (
        <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
          {floatingHearts.map((h) => (
            <motion.div
              key={h.id}
              initial={{ y: '105vh', opacity: 0 }}
              animate={{ y: '-12vh', opacity: [0, 0.9, 0] }}
              transition={{
                duration: h.duration,
                delay: h.delay,
                repeat: 1,
                ease: 'easeOut',
              }}
              style={{ left: `${h.left}%`, fontSize: `${h.size}px` }}
              className="absolute text-[#F3B8D0]"
            >
              ♥
            </motion.div>
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-3xl">
        <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#D6B77A]">
          <Sparkles className="h-3.5 w-3.5 text-[#F3B8D0]" />
          {SITE_CONTENT.finale.eyebrow}
        </span>

        <h2 className="mt-3 font-serif text-4xl font-semibold text-[#FFF8F2] sm:text-5xl md:text-6xl">
          {SITE_CONTENT.finale.title}
        </h2>

        {/* Birthday Cake with EXACTLY 20 candles */}
        <div className="mx-auto mt-16 max-w-[340px] sm:max-w-[400px]">
          {/* 20 Candles Row */}
          <div
            className="mx-auto flex w-[88%] items-end justify-between px-1"
            aria-label="20 lilin ulang tahun"
          >
            {Array.from({ length: TOTAL_CANDLES }, (_, idx) => {
              const isOut = idx < extinguishedCount;
              return (
                <div key={idx} className="candle relative flex flex-col items-center">
                  {/* Flame */}
                  <span
                    className={`candle-flame absolute -top-4 left-1/2 h-3.5 w-2 rounded-full bg-gradient-to-t from-[#FF9F43] via-[#FFD97D] to-[#FFF8F2] shadow-[0_0_10px_#FFD97D] transition-all duration-300 ${
                      isOut ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
                    }`}
                  />
                  {/* Candle stick */}
                  <div
                    className="h-10 w-1.5 rounded-t-sm sm:h-11 sm:w-2"
                    style={{
                      background:
                        idx % 2 === 0
                          ? 'repeating-linear-gradient(135deg, #FFF8F2 0 4px, #F3B8D0 4px 8px)'
                          : 'repeating-linear-gradient(135deg, #FFF8F2 0 4px, #D6B77A 4px 8px)',
                    }}
                  />
                </div>
              );
            })}
          </div>

          {/* Cake Top Tier */}
          <div className="mx-auto h-14 w-[86%] rounded-t-[28px] border-b-4 border-[#E29AB7] bg-gradient-to-b from-[#F9D5E5] to-[#F3B8D0] shadow-inner" />

          {/* Cake Middle Tier */}
          <div className="mx-auto flex h-20 w-[94%] items-center justify-center rounded-t-xl border-b-4 border-[#C7A15B] bg-gradient-to-b from-[#3E245E] to-[#241638] shadow-lg">
            <span className="font-serif text-lg tracking-[0.22em] text-[#D6B77A]">
              REVA • 20
            </span>
          </div>

          {/* Cake Base Tier */}
          <div className="mx-auto flex h-12 w-full items-center justify-center rounded-b-3xl rounded-t-md border-b-8 border-[#140D24] bg-gradient-to-b from-[#2E1A47] to-[#1D1130] shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
            <Heart className="h-4 w-4 fill-[#F3B8D0] text-[#F3B8D0]" />
          </div>
        </div>

        {/* Make a Wish Button */}
        {!wished && (
          <motion.button
            type="button"
            onClick={() => setWished(true)}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F3B8D0] to-[#D6B77A] px-8 py-3.5 text-sm font-semibold tracking-wide text-[#090B1D] shadow-[0_0_35px_rgba(243,184,208,0.4)] transition hover:shadow-[0_0_48px_rgba(214,183,122,0.6)]"
          >
            <Sparkles className="h-4 w-4" />
            <span>{SITE_CONTENT.finale.buttonLabel}</span>
          </motion.button>
        )}

        {/* Final Birthday Message */}
        <AnimatePresence>
          {showMessage && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="mx-auto mt-12 max-w-2xl space-y-5 rounded-3xl border border-[#D6B77A]/35 bg-[#090B1D]/70 p-7 shadow-2xl backdrop-blur-md sm:p-10"
            >
              <h3 className="font-serif text-3xl font-semibold text-[#F3B8D0] sm:text-4xl">
                {SITE_CONTENT.finale.headline}
              </h3>

              <p className="font-serif text-xl italic leading-relaxed text-[#FFF8F2]/95 sm:text-2xl">
                {SITE_CONTENT.finale.wish}
              </p>

              <p className="text-sm italic text-[#A99BCB]">
                {SITE_CONTENT.finale.fromLine}
              </p>

              <p className="text-sm uppercase tracking-[0.22em] text-[#D6B77A]">
                {SITE_CONTENT.finale.signature}
              </p>

              <p
                className="pt-2 font-serif text-2xl font-semibold italic text-[#F3B8D0] sm:text-4xl"
                style={{ textShadow: '0 0 28px rgba(243, 184, 208, 0.5)' }}
              >
                {SITE_CONTENT.finale.closingExact}
              </p>

              <button
                type="button"
                onClick={() => setWished(false)}
                className="mt-4 inline-flex items-center gap-2 text-xs text-[#A99BCB] transition hover:text-[#D6B77A]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Ulangi perayaannya</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
