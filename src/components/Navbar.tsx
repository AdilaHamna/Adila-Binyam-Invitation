import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

interface NavLink {
  id: string;
  label: string;
}

const NAV_LINKS: NavLink[] = [
  { id: 'hero', label: 'Save the Date' },
  { id: 'our-story', label: 'Our Story' },
  { id: 'celebration', label: 'The Celebration' },
  { id: 'invitation', label: 'Invitation' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const scrollPosition = window.scrollY + window.innerHeight * 0.38;
      let current = 'hero';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPosition) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-30 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#E5D4B6]/60 bg-[#FAF7F2]/85 py-3 shadow-[0_8px_30px_-14px_rgba(120,92,48,0.12)] backdrop-blur-md'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 sm:px-8">
        {/* Monogram Brand Link */}
        <button
          type="button"
          onClick={() => handleNavClick('hero')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
          aria-label="Scroll to top"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C5A059]/60 bg-[#FFFDFA]/80 font-serif-editorial text-sm tracking-wider text-[#9A7534] shadow-xs transition-all duration-300 group-hover:border-[#C5A059] group-hover:shadow-[0_0_16px_rgba(197,160,89,0.28)]">
            A<span className="font-script mx-0.5 text-xs text-[#C5A059]">&amp;</span>B
          </span>
          <span
            className={`hidden sm:inline-block font-serif-editorial text-base tracking-[0.14em] text-[#4E4037] transition-opacity duration-500 ${
              scrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            Adila Hamna &amp; Binyamin
          </span>
        </button>

        {/* Desktop Links */}
        <nav aria-label="Wedding sections" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`relative py-1 font-sans-luxury text-[11px] font-medium uppercase tracking-[0.22em] transition-colors duration-300 focus:outline-none ${
                  isActive ? 'text-[#9A7534]' : 'text-[#6A5A4E] hover:text-[#9A7534]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Mobile Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-[#C5A059]/45 bg-[#FFFDFA]/80 text-[#7D633B] backdrop-blur-sm transition-colors hover:border-[#C5A059]"
        >
          {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Mobile wedding navigation"
            className="overflow-hidden border-b border-[#E5D4B6]/60 bg-[#FAF7F2]/96 backdrop-blur-lg md:hidden"
          >
            <div className="flex flex-col items-center gap-4 py-6">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`font-sans-luxury text-xs uppercase tracking-[0.25em] transition-colors ${
                      isActive ? 'font-medium text-[#9A7534]' : 'text-[#5E5047]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
