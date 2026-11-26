import React, { useEffect, useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX, ChevronDown, ChevronUp } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function MusicPlayer({ audioRef, isPlaying, setIsPlaying, hasEntered }) {
  const [hasAudio, setHasAudio] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(() => {
    try {
      const saved = localStorage.getItem('reva-volume');
      if (saved !== null) {
        const value = Number(saved);
        if (Number.isFinite(value)) return Math.max(0, Math.min(1, value));
      }
    } catch {
      // Private browsing can disable local storage; keep the default volume.
    }
    return 0.7;
  });
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(SITE_CONTENT.audio.src, { method: 'HEAD' })
      .then((res) => {
        if (active && !res.ok) setHasAudio(false);
      })
      .catch(() => {
        if (active) setHasAudio(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;
    audio.volume = volume;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const onLoaded = () => setDuration(audio.duration || 0);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onError = () => {
      setHasAudio(false);
      setIsPlaying(false);
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('error', onError);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('error', onError);
    };
  }, [audioRef, setIsPlaying, volume]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio || !hasAudio) return;
    if (audio.paused) {
      audio.play().catch(() => setHasAudio(false));
    } else {
      audio.pause();
    }
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const pct = Number(e.target.value);
    audio.currentTime = (pct / 100) * duration;
  };

  const handleVolume = (e) => {
    const v = Number(e.target.value);
    setVolume(v);
    if (audioRef.current) audioRef.current.volume = v;
    try {
      localStorage.setItem('reva-volume', String(v));
    } catch {
      // Playback continues normally when local storage is unavailable.
    }
  };

  if (!hasEntered) return null;

  const progressPct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <aside
      aria-label="Pemutar musik romantis"
      className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-md rounded-2xl border border-[#D6B77A]/35 bg-[#090B1D]/88 p-3 shadow-[0_16px_45px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:left-auto sm:right-5 sm:w-80"
    >
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={togglePlay}
          disabled={!hasAudio}
          aria-label={isPlaying ? 'Jeda lagu' : 'Putar lagu'}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#F3B8D0] to-[#D6B77A] text-[#090B1D] shadow-md transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-45"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <Music
              className={`h-3.5 w-3.5 shrink-0 text-[#F3B8D0] ${
                isPlaying ? 'animate-pulse' : ''
              }`}
            />
            <p className="truncate text-xs font-semibold text-[#FFF8F2]">
              {SITE_CONTENT.audio.title}
            </p>
          </div>
          <p className="truncate text-[11px] text-[#A99BCB]">
            {hasAudio ? SITE_CONTENT.audio.subtitle : 'File lagu belum tersedia (/audio/our-song.mp3)'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? 'Perluas pemutar musik' : 'Perkecil pemutar musik'}
          className="rounded-full p-1.5 text-[#A99BCB] hover:bg-white/10 hover:text-[#FFF8F2]"
        >
          {collapsed ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
      </div>

      {!collapsed && hasAudio && (
        <div className="mt-2.5 space-y-2 border-t border-white/10 pt-2.5">
          {/* Progress */}
          <div className="flex items-center gap-2 text-[10px] text-[#A99BCB]">
            <span className="w-8 tabular-nums">{formatTime(currentTime)}</span>
            <input
              type="range"
              min="0"
              max="100"
              value={progressPct}
              onChange={handleSeek}
              aria-label="Posisi lagu"
              className="h-1 flex-1 cursor-pointer accent-[#F3B8D0]"
            />
            <span className="w-8 text-right tabular-nums">{formatTime(duration)}</span>
          </div>

          {/* Volume */}
          <div className="flex items-center gap-2">
            {volume === 0 ? (
              <VolumeX className="h-3.5 w-3.5 text-[#A99BCB]" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#D6B77A]" />
            )}
            <input
              type="range"
              min="0"
              max="1"
              step="0.02"
              value={volume}
              onChange={handleVolume}
              aria-label="Volume lagu"
              className="h-1 w-24 cursor-pointer accent-[#D6B77A]"
            />
          </div>
        </div>
      )}
    </aside>
  );
}
