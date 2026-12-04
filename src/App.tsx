import { motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { RomanticAtmosphere } from './components/RomanticAtmosphere';
import { HeroSection } from './components/HeroSection';
import { OurStorySection } from './components/OurStorySection';
import { CelebrationSection } from './components/CelebrationSection';
import { InvitationSection } from './components/InvitationSection';
import { FinalSection } from './components/FinalSection';
import { MusicPlayer } from './components/MusicPlayer';

export function App() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <div className="relative min-h-screen bg-[#FAF7F2] text-[#2F2621] paper-grain">
      {/* Subtle Champagne Gold Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX: smoothProgress }}
        aria-hidden="true"
        className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#DFC48C] via-[#C5A059] to-[#A67F38]"
      />

      {/* Ambient Floating Rose Petals & Subtle Golden Sparkles */}
      <RomanticAtmosphere />

      {/* Minimalist Smooth-Scrolling Navigation */}
      <Navbar />

      {/* Main Wedding Announcement Flow */}
      <main className="relative z-10">
        <HeroSection />
        <OurStorySection />
        <CelebrationSection />
        <InvitationSection />
      </main>

      {/* Final Save the Date Section & Share Control */}
      <div className="relative z-10">
        <FinalSection />
      </div>

      {/* Interactive Soft Piano & Violin Music Player (Starts Paused) */}
      <MusicPlayer />
    </div>
  );
}

export default App;
