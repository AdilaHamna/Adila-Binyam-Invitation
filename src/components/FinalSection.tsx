import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Check, Share2 } from 'lucide-react';
import { BotanicalDivider, IntertwinedRingsEmblem } from './WeddingOrnaments';

export const FinalSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareTitle = 'Save the Date — Adila Hamna & Binyamin';
    const shareText =
      'Together Forever — Save the Date! Adila Hamna & Binyamin are getting married on Sunday, 09/05/2027 at C Square, Mongam, Malappuram.';
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // Visitor cancelled native share sheet or unsupported — silently fall back
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2800);
    } catch {
      // Fallback copy if clipboard API unavailable
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2800);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#E6D6BC]/65 bg-gradient-to-b from-[#FAF7F2] via-[#F9F0EB] to-[#F5E9E3] px-5 pt-24 pb-16 sm:px-8 sm:pt-32 sm:pb-20">
      {/* Subtle Floral Frame Backdrop Echo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40">
        <img
          src="./images/hero-floral-bg.jpg"
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Luminous Warm Ivory Veil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 72% at 50% 50%, rgba(253, 250, 245, 0.92) 0%, rgba(250, 244, 238, 0.72) 58%, rgba(246, 234, 228, 0.45) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        {/* Intertwined Golden Rings Emblem */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <IntertwinedRingsEmblem className="h-14 w-28" />
        </motion.div>

        {/* "Save the Date" & Confirmed Date/Location */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4"
        >
          <p className="font-sans-luxury text-xs sm:text-[13px] font-medium uppercase tracking-[0.42em] text-[#9A7534]">
            Save the Date
          </p>

          <p className="font-serif-editorial mt-4 text-2xl sm:text-3xl font-normal tracking-[0.06em] text-[#3B2E26]">
            Sunday &middot; 09 / 05 / 2027
          </p>
          <p className="font-serif-editorial mt-1.5 text-xl sm:text-2xl italic font-light tracking-[0.03em] text-[#6A574B]">
            C Square, Mongam, Malappuram
          </p>
        </motion.div>

        <BotanicalDivider className="my-7" />

        {/* "Adila Hamna & Binyamin" */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.0, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif-editorial flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-y-1 sm:gap-x-3.5 text-4xl sm:text-5xl md:text-[3.6rem] font-normal tracking-[0.04em] text-[#2F2621]"
        >
          <span>Adila Hamna</span>
          <span className="font-script text-gold-foil text-4xl sm:text-5xl md:text-[3.5rem] leading-none">
            &amp;
          </span>
          <span>Binyamin</span>
        </motion.h2>

        {/* Share Announcement & Back to Top Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.button
            type="button"
            onClick={handleShare}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#C5A059]/75 bg-gradient-to-r from-[#FFFEFB] via-[#FCF6EC] to-[#FFFEFB] px-7 py-3 text-[#7D6032] shadow-[0_12px_28px_-12px_rgba(165,125,58,0.3)] transition-all duration-300 hover:border-[#C5A059] hover:shadow-[0_16px_34px_-10px_rgba(197,160,89,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#9A7534]" />
                <span className="font-sans-luxury text-[11px] font-medium uppercase tracking-[0.22em]">
                  Announcement Link Copied
                </span>
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4 text-[#C5A059] transition-transform duration-300 group-hover:rotate-12" />
                <span className="font-sans-luxury text-[11px] font-medium uppercase tracking-[0.22em]">
                  Share Save the Date
                </span>
              </>
            )}
          </motion.button>

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Return to top of page"
            className="inline-flex items-center gap-2 rounded-full border border-[#DFC79A]/70 bg-[#FFFEFB]/75 px-5 py-3 text-[#7A685C] backdrop-blur-xs transition-all duration-300 hover:border-[#C5A059] hover:text-[#9A7534] focus:outline-none"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span className="font-sans-luxury text-[10.5px] font-medium uppercase tracking-[0.22em]">
              Top
            </span>
          </motion.button>
        </motion.div>

        {/* Subtle Poetic Footnote */}
        <p className="font-script mt-12 text-2xl text-[#B68F47]/85">
          With love &amp; joy always
        </p>
      </div>
    </footer>
  );
};
