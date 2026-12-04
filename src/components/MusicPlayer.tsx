import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Pause, Play } from 'lucide-react';
import { WeddingMusicEngine } from '../audio/weddingMusicEngine';

export const MusicPlayer: React.FC = () => {
  const engineRef = useRef<WeddingMusicEngine | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    engineRef.current = new WeddingMusicEngine();
    return () => {
      engineRef.current?.destroy();
      engineRef.current = null;
    };
  }, []);

  const handleToggle = async () => {
    if (!engineRef.current) return;
    setHasInteracted(true);
    const playing = await engineRef.current.toggle();
    setIsPlaying(playing);
  };

  return (
    <div className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-40 flex flex-col items-end gap-2">
      {/* Subtle invitation whisper tooltip before first interaction */}
      <AnimatePresence>
        {!hasInteracted && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.94 }}
            transition={{ duration: 0.6, delay: 1.4 }}
            className="pointer-events-none hidden sm:flex items-center gap-1.5 rounded-full border border-[#DFC693]/70 bg-[#FDFBF7]/92 px-3.5 py-1.5 text-[11px] tracking-[0.14em] text-[#7D633B] shadow-[0_8px_24px_rgba(120,90,45,0.12)] backdrop-blur-md"
          >
            <Music className="h-3 w-3 text-[#C5A059]" />
            <span className="font-sans-luxury uppercase">Soft Piano &amp; Violin</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Play / Pause Pill */}
      <motion.button
        type="button"
        onClick={handleToggle}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        aria-label={isPlaying ? 'Pause wedding background music' : 'Play romantic wedding background music'}
        aria-pressed={isPlaying}
        className="group relative flex items-center gap-3 rounded-full border border-[#C5A059]/60 bg-[#FDFBF7]/92 py-2.5 pr-4 pl-2.5 text-[#3B2E26] shadow-[0_14px_34px_-10px_rgba(116,86,44,0.28)] backdrop-blur-md transition-all duration-300 hover:border-[#C5A059] hover:bg-[#FFFEFB] hover:shadow-[0_16px_38px_-8px_rgba(197,160,89,0.34)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
      >
        {/* Subtle pulsing golden aura when paused to gently invite tap without being intrusive */}
        {!isPlaying && !hasInteracted && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-0.5 rounded-full border border-[#C5A059]/45 animate-ping [animation-duration:3.2s]"
          />
        )}

        {/* Circular Gold Play/Pause Disc */}
        <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#DFC389] via-[#C5A059] to-[#9E7734] text-[#FFFDFA] shadow-[inset_0_1px_2px_rgba(255,255,255,0.5)] transition-transform duration-300 group-hover:scale-105">
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 fill-current" />
          ) : (
            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
          )}
        </span>

        {/* Label & Live Animated Audio Bars */}
        <div className="flex items-center gap-2.5">
          <div className="text-left leading-tight">
            <p className="font-sans-luxury text-[10px] font-medium uppercase tracking-[0.2em] text-[#9A7534]">
              {isPlaying ? 'Now Playing' : 'Wedding Music'}
            </p>
            <p className="font-serif-editorial text-sm italic text-[#4E4037]">
              {isPlaying ? 'Piano & Violin' : 'Tap to Listen'}
            </p>
          </div>

          {/* Equalizer Wave Indicator */}
          <div className="flex h-4 w-4 items-end justify-center gap-[2.5px]" aria-hidden="true">
            <span
              className={`w-[2px] rounded-full bg-[#C5A059] transition-all duration-300 ${
                isPlaying ? 'h-3.5 eq-bar-1' : 'h-1.5 opacity-45'
              }`}
            />
            <span
              className={`w-[2px] rounded-full bg-[#C5A059] transition-all duration-300 ${
                isPlaying ? 'h-4 eq-bar-2' : 'h-2.5 opacity-45'
              }`}
            />
            <span
              className={`w-[2px] rounded-full bg-[#C5A059] transition-all duration-300 ${
                isPlaying ? 'h-3 eq-bar-3' : 'h-1.5 opacity-45'
              }`}
            />
          </div>
        </div>
      </motion.button>
    </div>
  );
};
