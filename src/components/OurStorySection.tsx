import React from 'react';
import { motion } from 'framer-motion';
import { BotanicalDivider, IntertwinedRingsEmblem } from './WeddingOrnaments';

const PILLARS = [
  {
    script: 'Two Hearts',
    caption: 'Bound by grace, warmth, and an enduring love',
  },
  {
    script: 'One Promise',
    caption: 'To cherish every sunrise and every quiet moment',
  },
  {
    script: 'Forever Begins',
    caption: 'Stepping hand in hand into a beautiful new chapter',
  },
];

export const OurStorySection: React.FC = () => {
  return (
    <section
      id="our-story"
      className="relative overflow-hidden py-24 sm:py-32 px-5 sm:px-8 bg-gradient-to-b from-[#FAF7F2] via-[#FCF9F4] to-[#F8F1EA]"
    >
      {/* Subtle Pastel Blush Ambient Radiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 romantic-glow blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="font-sans-luxury text-[11px] font-medium uppercase tracking-[0.34em] text-[#9A7534]">
            A New Chapter
          </p>
          <h2 className="font-serif-editorial mt-3 text-4xl sm:text-5xl md:text-[3.35rem] font-normal tracking-[0.04em] text-[#2F2621]">
            Our Story
          </h2>
          <BotanicalDivider className="mt-5" />
        </motion.div>

        {/* Fine-Art Watercolor Botanical Bouquet seamlessly blended onto cotton paper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-8 sm:mt-10 flex max-w-md justify-center"
        >
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src="./images/story-botanical.jpg"
              alt="Soft watercolor blush peonies, ivory roses, and champagne gold botanical leaves"
              className="w-full max-w-[340px] sm:max-w-[390px] object-contain mix-blend-multiply opacity-95"
              style={{
                maskImage: 'radial-gradient(ellipse 76% 74% at 50% 50%, black 58%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 76% 74% at 50% 50%, black 58%, transparent 100%)',
              }}
            />
          </div>
        </motion.div>

        {/* Romantic Heartfelt Message */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-4 max-w-2xl text-center"
        >
          <p className="font-script text-3xl sm:text-4xl text-[#B38B42]">
            Two hearts, one timeless journey
          </p>

          <div className="mt-6 space-y-5 font-serif-editorial text-xl sm:text-[1.35rem] leading-[1.82] font-light text-[#4F4239]">
            <p>
              Every love story holds its own quiet magic &mdash; the tender moments, shared laughter,
              and unspoken understanding that gently guide two souls toward one another.
            </p>
            <p>
              With full hearts and endless gratitude, <span className="font-normal text-[#2F2621]">Adila Hamna</span>{' '}
              and <span className="font-normal text-[#2F2621]">Binyamin</span> are overjoyed to begin a brand new
              journey together as life partners &mdash; woven with love, devotion, and a promise that
              lasts forever.
            </p>
          </div>

          {/* Fine Intertwined Golden Rings Emblem */}
          <div className="mt-8 flex justify-center">
            <IntertwinedRingsEmblem className="h-12 w-24 opacity-90" />
          </div>
        </motion.div>

        {/* Three Subtle Poetic Keepsake Highlights */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
          {PILLARS.map((item, idx) => (
            <motion.div
              key={item.script}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: idx * 0.14, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group relative rounded-2xl border border-[#E5D3B3]/65 bg-[#FFFEFB]/75 px-6 py-7 text-center shadow-[0_12px_34px_-18px_rgba(125,94,48,0.16)] backdrop-blur-xs transition-all duration-500 hover:border-[#C5A059]/75 hover:bg-[#FFFEFB] hover:shadow-[0_18px_40px_-14px_rgba(197,160,89,0.24)]"
            >
              <span
                aria-hidden="true"
                className="mx-auto mb-3 block h-1.5 w-1.5 rotate-45 bg-[#C5A059]/75 transition-transform duration-500 group-hover:scale-125"
              />
              <p className="font-script text-2xl sm:text-[1.7rem] text-[#A8803B]">{item.script}</p>
              <p className="font-serif-editorial mt-2 text-base sm:text-[1.06rem] leading-relaxed text-[#64554B]">
                {item.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
