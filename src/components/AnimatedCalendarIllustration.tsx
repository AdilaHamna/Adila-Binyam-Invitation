import React from 'react';
import { motion } from 'framer-motion';

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

// May 2027 starts on Saturday (index 6) and has 31 days; May 9 is Sunday!
const MAY_2027_DAYS: Array<number | null> = [
  null,
  null,
  null,
  null,
  null,
  null,
  1,
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14,
  15,
  16,
  17,
  18,
  19,
  20,
  21,
  22,
  23,
  24,
  25,
  26,
  27,
  28,
  29,
  30,
  31,
  null,
  null,
  null,
  null,
  null,
];

export const AnimatedCalendarIllustration: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      className="relative mx-auto flex w-full max-w-[320px] sm:max-w-[355px] items-center justify-center py-6 select-none"
      aria-label="Animated luxury wedding calendar for May 2027 highlighting Sunday 9 May 2027"
    >
      {/* Ambient blush & champagne halo behind calendar */}
      <motion.div
        animate={{ scale: [1, 1.07, 1], opacity: [0.55, 0.85, 0.55] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-6 rounded-full romantic-glow blur-xl"
      />

      {/* Decorative subtle floating gold sparkle accents */}
      <motion.svg
        animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.15, 0.8], rotate: [0, 15, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        className="pointer-events-none absolute -top-1 -right-2 text-[#C5A059]"
      >
        <path
          d="M12 2L13.8 10.2L22 12L13.8 13.8L12 22L10.2 13.8L2 12L10.2 10.2L12 2Z"
          fill="currentColor"
        />
      </motion.svg>

      <motion.svg
        animate={{ opacity: [0.2, 0.9, 0.2], scale: [0.85, 1.1, 0.85] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 1.4 }}
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        className="pointer-events-none absolute bottom-3 -left-3 text-[#D5B26E]"
      >
        <path
          d="M12 2L13.8 10.2L22 12L13.8 13.8L12 22L10.2 13.8L2 12L10.2 10.2L12 2Z"
          fill="currentColor"
        />
      </motion.svg>

      {/* Subtle stacked back stationery sheet */}
      <motion.div
        animate={{ rotate: [-2.4, -1.6, -2.4], y: [2, 5, 2] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-x-3 top-9 bottom-3 rounded-2xl border border-[#DFC693]/55 bg-[#F6ECE6]/80 shadow-sm"
      />

      {/* Secondary fluttering vellum sheet */}
      <motion.div
        animate={{ rotate: [1.8, 2.7, 1.8], y: [1, -2, 1] }}
        transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="absolute inset-x-2 top-8 bottom-4 rounded-2xl border border-[#C5A059]/30 bg-[#FDF9F4]/90"
      />

      {/* Primary Keepsake Calendar Card */}
      <div className="animate-page-breath relative z-10 w-full rounded-2xl border border-[#C5A059]/50 bg-gradient-to-b from-[#FFFEFB] via-[#FCF8F2] to-[#F7EFE6] p-5 sm:p-6 shadow-[0_24px_55px_-18px_rgba(116,86,44,0.22)]">
        {/* Triple Gold Binding Rings */}
        <div className="pointer-events-none absolute -top-4 left-0 right-0 flex justify-around px-10">
          {[0, 1, 2].map((ring) => (
            <div key={ring} className="flex flex-col items-center">
              <div className="h-7 w-3.5 rounded-full border-[2.5px] border-[#C5A059] bg-gradient-to-b from-[#F4E3BC] via-[#C5A059] to-[#8F6A29] shadow-sm" />
              <div className="-mt-1.5 h-2 w-2 rounded-full bg-[#E5D3B3] ring-1 ring-[#C5A059]/50" />
            </div>
          ))}
        </div>

        {/* Calendar Ribbon Header — May 2027 */}
        <div className="mt-2 rounded-xl border border-[#E5CFA2]/60 bg-gradient-to-r from-[#F9ECEB]/80 via-[#FDF6F0] to-[#F9ECEB]/80 px-4 py-3 text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span className="h-[1px] w-6 bg-[#C5A059]/55" />
            <span className="font-serif-editorial text-xs font-semibold uppercase tracking-[0.28em] text-[#9A7534]">
              May 2027
            </span>
            <span className="h-[1px] w-6 bg-[#C5A059]/55" />
          </div>
          <p className="font-script mt-0.5 text-xl text-[#B08942]">Adila Hamna &amp; Binyamin</p>
        </div>

        {/* Weekday Headers */}
        <div className="mt-4 mb-2 grid grid-cols-7 gap-1 px-0.5 text-center">
          {WEEKDAYS.map((day, idx) => (
            <span
              key={`${day}-${idx}`}
              className={`font-sans-luxury text-[9.5px] font-medium tracking-[0.12em] ${
                idx === 0 ? 'text-[#B08942]' : 'text-[#9B8A7B]'
              }`}
            >
              {day}
            </span>
          ))}
        </div>

        {/* May 2027 Dates Grid */}
        <div className="relative grid grid-cols-7 gap-1.5">
          {MAY_2027_DAYS.map((day, idx) => {
            const isWeddingDay = day === 9;
            if (day === null) {
              return <div key={`empty-${idx}`} className="aspect-square" aria-hidden="true" />;
            }

            return (
              <div
                key={day}
                className={`relative flex aspect-square items-center justify-center rounded-lg border transition-colors duration-500 ${
                  isWeddingDay
                    ? 'border-[#C5A059] bg-gradient-to-br from-[#FBF0EE] to-[#F3DCB9]/75 shadow-[0_0_20px_rgba(197,160,89,0.34)]'
                    : 'border-[#EAE0D0]/65 bg-[#FFFDFA]/75'
                }`}
              >
                {isWeddingDay ? (
                  <>
                    {/* Expanding golden pulse halo */}
                    <motion.span
                      animate={{ scale: [0.92, 1.42, 0.92], opacity: [0.65, 0, 0.65] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                      className="pointer-events-none absolute inset-0 rounded-lg border border-[#C5A059]/80"
                    />
                    {/* Subtle romantic heart watermark behind the 9 */}
                    <motion.svg
                      animate={{ scale: [1, 1.12, 1] }}
                      transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                      viewBox="0 0 24 24"
                      className="pointer-events-none absolute h-7 w-7 text-[#C5A059]/25"
                      fill="currentColor"
                    >
                      <path d="M12 20.6C12 20.6 4.2 15.6 4.2 9.7C4.2 7.1 6.2 5.2 8.6 5.2C10.1 5.2 11.4 6 12 7.2C12.6 6 13.9 5.2 15.4 5.2C17.8 5.2 19.8 7.1 19.8 9.7C19.8 15.6 12 20.6 12 20.6Z" />
                    </motion.svg>
                    <span className="relative z-10 font-serif-editorial text-sm sm:text-base font-semibold text-[#8E6521]">
                      9
                    </span>
                  </>
                ) : (
                  <span className="font-serif-editorial text-xs sm:text-[13px] text-[#6B5B4F]">
                    {day}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer Keepsake Note */}
        <div className="mt-4 flex items-center justify-center gap-2 border-t border-[#E6D6BE]/70 pt-3">
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            className="text-[#C5A059]"
          >
            <circle cx="9.5" cy="13" r="5.5" stroke="currentColor" strokeWidth="1.6" />
            <circle cx="14.5" cy="13" r="5.5" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          <span className="font-sans-luxury text-[10px] font-medium uppercase tracking-[0.24em] text-[#8E7652]">
            Sunday &middot; 09 / 05 / 2027
          </span>
        </div>
      </div>
    </motion.div>
  );
};
