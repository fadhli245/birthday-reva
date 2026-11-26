import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
const GalaxyBackground = lazy(() => import('./components/GalaxyBackground'));
import OpeningScreen from './components/OpeningScreen';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import JourneySection from './components/JourneySection';
import AboutRevaSection from './components/AboutRevaSection';
import MovieSection from './components/MovieSection';
import AgreementSection from './components/AgreementSection';
import ReasonsSection from './components/ReasonsSection';
import LoveLetterSection from './components/LoveLetterSection';
import SecretMessageSection from './components/SecretMessageSection';
import BirthdayFinaleSection from './components/BirthdayFinaleSection';
import MusicPlayer from './components/MusicPlayer';
import { SITE_CONTENT } from './data/content';

export default function App() {
  const [hasEntered, setHasEntered] = useState(() => {
    try {
      return sessionStorage.getItem('reva-intro-seen') === '1';
    } catch {
      return false;
    }
  });
  const [hyperspace, setHyperspace] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Lock body scroll while opening screen is active
  useEffect(() => {
    document.body.style.overflow = hasEntered ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [hasEntered]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!hasEntered || !audio || audio.src) return;
    audio.src = SITE_CONTENT.audio.src;
    audio.loop = true;
  }, [hasEntered]);

  const handleEnterUniverse = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.src = SITE_CONTENT.audio.src;
      audio.loop = true;
      try {
        const savedVolume = localStorage.getItem('reva-volume');
        if (savedVolume !== null && Number.isFinite(Number(savedVolume))) {
          audio.volume = Math.max(0, Math.min(1, Number(savedVolume)));
        }
      } catch {
        // The default volume is used when local storage is unavailable.
      }
      audio.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }

    setHyperspace(true);
    setTimeout(() => {
      setHyperspace(false);
      setHasEntered(true);
      try {
        sessionStorage.setItem('reva-intro-seen', '1');
      } catch {
        // The intro still works when session storage is unavailable.
      }
    }, reducedMotion ? 50 : 850);
  };

  const handleVideoPlay = () => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
      setIsPlaying(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#090B1D] text-[#FFF8F2]">
        <Suspense
          fallback={
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(243,184,208,0.12),transparent_42%),radial-gradient(ellipse_at_15%_15%,rgba(36,22,56,0.8),transparent_55%)]"
            />
          }
        >
          <GalaxyBackground hyperspace={hyperspace} reducedMotion={reducedMotion} />
        </Suspense>

        {/* Audio element (never auto-plays before user interaction) */}
        <audio ref={audioRef} preload="none" />

        {!hasEntered && (
          <OpeningScreen onEnter={handleEnterUniverse} reducedMotion={reducedMotion} />
        )}

        {hasEntered && (
          <>
            <Navbar />

            <main className="relative z-10 pb-28">
              <HeroSection />
              <JourneySection />
              <AboutRevaSection />
              <MovieSection onVideoPlay={handleVideoPlay} />
              <AgreementSection />
              <ReasonsSection />
              <LoveLetterSection />
              <SecretMessageSection />
              <BirthdayFinaleSection reducedMotion={reducedMotion} />
            </main>

            <footer className="relative z-10 border-t border-white/10 px-6 pb-28 pt-10 text-center text-xs text-[#A99BCB]">
              <p>
                Dibuat dengan <span className="text-[#F3B8D0]">♥</span> oleh{' '}
                <span className="font-medium text-[#D6B77A]">{SITE_CONTENT.creator}</span> untuk{' '}
                <span className="font-medium text-[#F3B8D0]">{SITE_CONTENT.girl}</span>
              </p>
              <p className="mt-1 text-[11px] text-[#A99BCB]/70">
                A Little Universe for Reva • 27 November 2026
              </p>
            </footer>
          </>
        )}

        <MusicPlayer
          audioRef={audioRef}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          hasEntered={hasEntered}
        />
      </div>
    </MotionConfig>
  );
}
