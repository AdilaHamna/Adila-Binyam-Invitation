import React from 'react';
import { motion } from 'framer-motion';
import { BotanicalDivider, CornerFiligree, MonogramCrest } from './WeddingOrnaments';

export const InvitationSection: React.FC = () => {
  return (
    <section
      id="invitation"
      className="relative overflow-hidden py-24 sm:py-32 px-5 sm:px-8 bg-[#FAF7F2]"
    >
      {/* Delicate Background Watercolor Floral Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-28"
        style={{
          maskImage: 'radial-gradient(ellipse 80% 72% at 50% 50%, transparent 32%, black 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 72% at 50% 50%, transparent 32%, black 100%)',
        }}
      >
        <img
          src="./images/hero-floral-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Section Eyebrow & Heading */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="font-sans-luxury text-[11px] font-medium uppercase tracking-[0.34em] text-[#9A7534]">
            With Love &amp; Blessings
          </p>
          <h2 className="font-serif-editorial mt-3 text-4xl sm:text-5xl md:text-[3.35rem] font-normal tracking-[0.04em] text-[#2F2621]">
            Wedding Invitation
          </h2>
          <BotanicalDivider className="mt-5" />
        </motion.div>

        {/* Formal Heirloom Letterpress Invitation Card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -4 }}
          className="group letterpress-card relative mx-auto mt-12 sm:mt-14 overflow-hidden rounded-[2rem] border border-[#C5A059]/55 px-7 py-12 sm:px-14 sm:py-16 md:px-20 md:py-20 text-center transition-shadow duration-700 hover:shadow-[0_32px_72px_-20px_rgba(148,110,48,0.24)]"
        >
          {/* Inner Arch Frame Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-[#C5A059]/35 transition-colors duration-500 group-hover:border-[#C5A059]/60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-5.5 rounded-[1.2rem] border border-[#DFC79A]/35"
          />

          <CornerFiligree position="tl" />
          <CornerFiligree position="tr" />
          <CornerFiligree position="bl" />
          <CornerFiligree position="br" />

          {/* Subtle Warm Blush Sheen Top Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-56 w-80 -translate-x-1/2 rounded-full bg-[#F5DFDD]/55 blur-3xl"
          />

          {/* Embossed A & B Wax/Gold Monogram Crest */}
          <motion.div
            whileHover={{ rotate: 4, scale: 1.04 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="relative z-10 inline-block"
          >
            <MonogramCrest size="lg" className="bg-[#FFFDFA]/90 shadow-[0_8px_24px_rgba(197,160,89,0.18)]" />
          </motion.div>

          {/* Formal Invitation Statement */}
          <blockquote className="relative z-10 mx-auto mt-9 max-w-xl">
            <p className="font-serif-editorial text-2xl sm:text-[2rem] md:text-[2.25rem] leading-[1.5] font-normal italic text-[#382D26]">
              &ldquo;Together with our families, we invite you to celebrate the beginning of our
              forever.&rdquo;
            </p>
          </blockquote>

          {/* Fine Gold Divider */}
          <div className="relative z-10 my-8 flex items-center justify-center gap-4" aria-hidden="true">
            <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-[#C5A059]/75" />
            <span className="h-2 w-2 rotate-45 border border-[#C5A059]" />
            <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-[#C5A059]/75" />
          </div>

          {/* Couple Signatures & Confirmed Details */}
          <div className="relative z-10">
            <p className="font-serif-editorial text-2xl sm:text-3xl tracking-[0.06em] text-[#2F2621]">
              Adila Hamna <span className="font-script text-gold-foil mx-1.5 text-3xl sm:text-4xl">&amp;</span> Binyamin
            </p>
            <p className="font-sans-luxury mt-4 text-[11px] font-medium uppercase tracking-[0.28em] text-[#9A7534]">
              Sunday &middot; 09 / 05 / 2027
            </p>
            <p className="font-serif-editorial mt-1.5 text-lg sm:text-xl italic text-[#6A574B]">
              C Square, Mongam, Malappuram
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
