import React, { useEffect, useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'home', label: 'Beranda' },
  { id: 'our-journey', label: 'Perjalanan Kita' },
  { id: 'movie', label: 'Movie' },
  { id: 'about-you', label: 'Tentang Kamu' },
  { id: 'our-agreement', label: 'Perjanjian Kita' },
  { id: 'reasons', label: 'Alasan Sayang' },
  { id: 'love-letter', label: 'Surat Kecil' },
  { id: 'secret', label: 'Pesan Rahasia' },
  { id: 'birthday', label: 'Kejutan' },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-32% 0px -55% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed left-0 right-0 top-3 z-40 px-4">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-white/15 bg-[#090B1D]/75 px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-6"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="inline-flex min-h-11 items-center gap-2 font-serif text-base font-medium tracking-wide text-[#D6B77A] sm:text-lg"
        >
          <Sparkles className="h-4 w-4 text-[#F3B8D0]" />
          <span>Untuk Reva</span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative inline-flex min-h-11 items-center rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'text-[#090B1D]'
                    : 'text-[#FFF8F2]/80 hover:text-[#F3B8D0]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#F3B8D0] to-[#D6B77A]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Mobile hamburger button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#FFF8F2] lg:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile compact menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-5xl rounded-2xl border border-white/15 bg-[#090B1D]/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`min-h-11 rounded-xl px-3 py-2.5 text-center text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-gradient-to-r from-[#F3B8D0]/25 to-[#D6B77A]/25 text-[#F3B8D0] ring-1 ring-[#F3B8D0]/40'
                        : 'text-[#FFF8F2]/80 hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
