import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronDown, MapPin } from 'lucide-react';
import { BotanicalDivider } from './WeddingOrnaments';

export const HeroSection: React.FC = () => {
  const scrollToStory = () => {
    const el = document.getElementById('our-story');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-14 sm:px-8"
    >
      {/* Bespoke Floral Watercolor Background with Subtle Cinematic Breathing */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0 }}
        animate={{ scale: [1.02, 1.055, 1.02], opacity: 1 }}
        transition={{
          opacity: { duration: 1.4, ease: 'easeOut' },
          scale: { duration: 24, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <img
          src="./images/hero-floral-bg.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center opacity-95"
        />
      </motion.div>

      {/* Luminous Soft Ivory Center Glow for Crisp Readability & Dreamy Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 66% at 50% 50%, rgba(253, 250, 245, 0.88) 0%, rgba(250, 246, 240, 0.56) 54%, rgba(250, 246, 240, 0.14) 100%)',
        }}
      />

      {/* Soft Seamless Bottom Fade into Warm Ivory Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-28 bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2]/65 to-transparent"
      />

      {/* Subtle Ambient Gold-Light Sunbeam */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.65, 0.35], scale: [1, 1.06, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full romantic-glow blur-2xl"
      />

      {/* Main Centered Editorial Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        {/* Golden Wedding Rings Heirloom Medallion */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="group relative mb-6 sm:mb-7"
        >
          {/* Radiant golden halo behind rings */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-[#F4DFDC]/65 via-[#E8CFA0]/45 to-[#FDF6E9]/70 blur-xl transition-opacity duration-700 group-hover:opacity-100"
          />
          {/* Outer hairline champagne ring */}
          <div className="relative rounded-full border border-[#C5A059]/55 p-1.5 sm:p-2 bg-[#FFFEFB]/70 shadow-[0_18px_45px_-14px_rgba(148,110,48,0.28)] backdrop-blur-xs transition-transform duration-700 group-hover:scale-[1.03]">
            <div className="relative h-28 w-28 sm:h-36 sm:w-36 overflow-hidden rounded-full border border-[#DFC48C]/75">
              <img
                src="./images/golden-rings.jpg"
                alt="Intertwined golden wedding rings resting on ivory silk with a blush rose petal"
                className="h-full w-full object-cover object-center scale-110 transition-transform duration-1000 group-hover:scale-115"
              />
              {/* Soft subtle sheen highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/55"
              />
            </div>

            {/* Tiny twinkling golden sparkle stars on the medallion rim */}
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              className="animate-sparkle pointer-events-none absolute -top-1.5 right-3 text-[#C5A059]"
            >
              <path
                d="M12 2L13.7 10.3L22 12L13.7 13.7L12 22L10.3 13.7L2 12L10.3 10.3L12 2Z"
                fill="currentColor"
              />
            </svg>
            <svg
              aria-hidden="true"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              className="animate-sparkle pointer-events-none absolute bottom-1 -left-1 text-[#DFBE7B]"
              style={{ animationDelay: '1.8s' }}
            >
              <path
                d="M12 2L13.7 10.3L22 12L13.7 13.7L12 22L10.3 13.7L2 12L10.3 10.3L12 2Z"
                fill="currentColor"
              />
            </svg>
          </div>
        </motion.div>

        {/* "Together Forever" Calligraphic Header */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="font-script text-3xl sm:text-4xl md:text-[2.65rem] text-[#B38B42] drop-shadow-[0_1px_12px_rgba(255,252,246,0.9)]"
        >
          Together Forever
        </motion.p>

        {/* "Save the Date" Eyebrow with Fine Hairlines */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 sm:mt-4 flex items-center justify-center gap-3.5 sm:gap-5"
        >
          <span className="h-[1px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-[#C5A059]/80" />
          <span className="font-sans-luxury text-[11px] sm:text-xs font-medium uppercase tracking-[0.38em] text-[#7D633B]">
            Save the Date
          </span>
          <span className="h-[1px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-[#C5A059]/80" />
        </motion.div>

        {/* Couple Names — Monumental Luxury Editorial Typography */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif-editorial mt-5 sm:mt-6 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-y-0.5 sm:gap-x-4 text-[2.65rem] leading-[1.08] font-normal tracking-[0.04em] text-[#2F2621] sm:text-6xl md:text-[4.35rem]"
        >
          <span>Adila Hamna</span>
          <span className="font-script text-gold-foil px-1 text-[2.5rem] sm:text-5xl md:text-6xl leading-none font-normal">
            &amp;
          </span>
          <span>Binyamin</span>
        </motion.h1>

        {/* Delicate Botanical Gold Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0.85 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
          className="my-6 sm:my-7"
        >
          <BotanicalDivider />
        </motion.div>

        {/* Sub-Announcement Lines & Confirmed Date / Venue Keepsake */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.92, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <p className="font-serif-editorial text-2xl sm:text-3xl font-normal tracking-[0.04em] text-[#4A3B32]">
            We are getting married!
          </p>

          {/* Luxury Ivory-Gold Date & Venue Ribbon */}
          <div className="mt-5 inline-flex flex-col sm:flex-row items-center gap-2.5 sm:gap-5 rounded-2xl sm:rounded-full border border-[#DFC79A]/75 bg-[#FFFEFB]/80 px-6 py-3 shadow-[0_12px_32px_-14px_rgba(148,110,48,0.2)] backdrop-blur-sm">
            <div className="flex items-center gap-2 text-[#5E4A36]">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" />
              <span className="font-serif-editorial text-base sm:text-lg font-medium tracking-[0.06em] text-[#3B2E26]">
                Sunday, 09 May 2027
              </span>
            </div>

            <span
              aria-hidden="true"
              className="hidden sm:inline-block h-4 w-[1px] bg-gradient-to-b from-transparent via-[#C5A059]/65 to-transparent"
            />

            <div className="flex items-center gap-2 text-[#5E4A36]">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" />
              <span className="font-serif-editorial text-base sm:text-lg italic tracking-[0.03em] text-[#6A574B]">
                C Square, Mongam, Malappuram
              </span>
            </div>
          </div>
        </motion.div>

        {/* Graceful Scroll Down Cue */}
        <motion.button
          type="button"
          onClick={scrollToStory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.35 }}
          aria-label="Scroll to Our Story"
          className="group mt-10 sm:mt-12 flex flex-col items-center gap-2 text-[#9A7534] transition-colors hover:text-[#7A5922] focus:outline-none"
        >
          <span className="font-sans-luxury text-[10px] uppercase tracking-[0.3em] opacity-80 transition-opacity group-hover:opacity-100">
            Scroll Down
          </span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C5A059]/45 bg-[#FFFEFB]/65 backdrop-blur-xs transition-all duration-300 group-hover:border-[#C5A059] group-hover:bg-[#FFFEFB]"
          >
            <ChevronDown className="h-4 w-4 text-[#B48B3E]" />
          </motion.span>
        </motion.button>
      </div>
    </section>
  );
};
