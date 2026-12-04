import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarPlus, ExternalLink, MapPin, Sparkles } from 'lucide-react';
import { AnimatedCalendarIllustration } from './AnimatedCalendarIllustration';
import { BotanicalDivider, CornerFiligree } from './WeddingOrnaments';

// Target: Sunday, 09 May 2027, 00:00:00 IST (+05:30)
const WEDDING_TIMESTAMP = new Date('2027-05-09T00:00:00+05:30').getTime();

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getTimeRemaining(): TimeRemaining {
  const diff = WEDDING_TIMESTAMP - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

export const CelebrationSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(() => getTimeRemaining());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const handleDownloadCalendar = () => {
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Adila Hamna & Binyamin//Save the Date//EN',
      'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT',
      'DTSTART;VALUE=DATE:20270509',
      'DTEND;VALUE=DATE:20270510',
      'SUMMARY:Wedding of Adila Hamna & Binyamin',
      'DESCRIPTION:Together with our families, we invite you to celebrate the beginning of our forever.',
      'LOCATION:C Square, Mongam, Malappuram',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Adila-Hamna-and-Binyamin-Wedding-09-05-2027.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const mapsUrl =
    'https://www.google.com/maps/search/?api=1&query=C+Square+Mongam+Malappuram';

  const countdownUnits = [
    { label: 'Days', value: String(timeLeft.days) },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="celebration"
      className="relative overflow-hidden py-24 sm:py-32 px-5 sm:px-8 bg-gradient-to-b from-[#F8F1EA] via-[#FBF5F2] to-[#FAF7F2]"
    >
      {/* Subtle Pastel Blush Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-[#F4DFDE]/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-[#ECD8B4]/35 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="font-sans-luxury text-[11px] font-medium uppercase tracking-[0.34em] text-[#9A7534]">
            A Joyful Occasion
          </p>
          <h2 className="font-serif-editorial mt-3 text-4xl sm:text-5xl md:text-[3.35rem] font-normal tracking-[0.04em] text-[#2F2621]">
            The Celebration
          </h2>
          <BotanicalDivider className="mt-5" />
        </motion.div>

        {/* Luxury Framed Stationery Sanctuary */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="letterpress-card relative mx-auto mt-12 sm:mt-14 overflow-hidden rounded-[2rem] border border-[#DFC79A]/70 p-8 sm:p-12 md:p-16"
        >
          {/* Delicate Interior Double Hairline Border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-[1.5rem] border border-[#C5A059]/28"
          />
          <CornerFiligree position="tl" />
          <CornerFiligree position="tr" />
          <CornerFiligree position="bl" />
          <CornerFiligree position="br" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Animated May 2027 Keepsake Calendar */}
            <div className="lg:col-span-6">
              <AnimatedCalendarIllustration />
            </div>

            {/* Wedding Date & Venue Details */}
            <div className="flex flex-col items-center text-center lg:col-span-6 lg:items-start lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DFC693]/75 bg-[#FAF2EC]/90 px-4 py-1.5 text-[#9A7534]">
                <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
                <span className="font-sans-luxury text-[10px] font-medium uppercase tracking-[0.26em]">
                  Mark Your Calendar
                </span>
              </div>

              <h3 className="font-serif-editorial mt-5 text-3xl sm:text-4xl md:text-[2.65rem] font-normal tracking-[0.03em] text-[#2F2621]">
                Our Wedding Date
              </h3>

              {/* Luminous Gold Foil Wedding Date */}
              <div className="mt-2.5 flex flex-col items-center lg:items-start">
                <p className="font-serif-editorial text-gold-foil text-3xl sm:text-4xl md:text-[2.75rem] font-medium tracking-[0.08em] leading-tight">
                  09 &middot; 05 &middot; 2027
                </p>
                <p className="font-script mt-1 text-3xl sm:text-[2.1rem] text-[#B08942]">
                  Sunday, 9th May 2027
                </p>
              </div>

              <div className="my-5 h-[1px] w-28 bg-gradient-to-r from-[#C5A059]/70 via-[#DFC693]/50 to-transparent lg:mx-0 mx-auto" />

              {/* Venue Location Card */}
              <div className="w-full max-w-md rounded-2xl border border-[#E5D3B3]/80 bg-[#FFFDFA]/85 p-5 shadow-[0_10px_28px_-16px_rgba(128,94,45,0.2)]">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 text-center sm:text-left">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFC693]/80 bg-gradient-to-br from-[#FBF0EE] to-[#F5E4C8]/70 text-[#B08942]">
                    <MapPin className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="font-sans-luxury text-[10px] font-medium uppercase tracking-[0.26em] text-[#9A7534]">
                      Wedding Venue
                    </p>
                    <p className="font-serif-editorial mt-1 text-2xl font-medium tracking-[0.02em] text-[#2F2621]">
                      C Square
                    </p>
                    <p className="font-serif-editorial text-lg italic text-[#6A574B]">
                      Mongam, Malappuram
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Map Directions & Save to Calendar */}
              <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <motion.a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/75 bg-gradient-to-r from-[#FFFEFB] via-[#FCF5EA] to-[#FFFEFB] px-5 py-2.5 text-[#7D6032] shadow-[0_10px_24px_-12px_rgba(165,125,58,0.3)] transition-all duration-300 hover:border-[#C5A059] hover:shadow-[0_14px_28px_-10px_rgba(197,160,89,0.4)]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
                  <span className="font-sans-luxury text-[10.5px] font-medium uppercase tracking-[0.2em]">
                    View Location
                  </span>
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </motion.a>

                <motion.button
                  type="button"
                  onClick={handleDownloadCalendar}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#DFC79A]/85 bg-[#FFFDFA]/80 px-5 py-2.5 text-[#6A574B] transition-all duration-300 hover:border-[#C5A059] hover:bg-[#FFFEFB] hover:text-[#8E6A2C]"
                >
                  <CalendarPlus className="h-3.5 w-3.5 text-[#C5A059]" />
                  <span className="font-sans-luxury text-[10.5px] font-medium uppercase tracking-[0.2em]">
                    Save to Calendar
                  </span>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Delicate Live Countdown Ribbon inside Sanctuary */}
          {!timeLeft.isPast && (
            <div className="relative z-10 mt-10 border-t border-[#E6D6BC]/70 pt-8">
              <p className="text-center font-sans-luxury text-[10px] font-medium uppercase tracking-[0.3em] text-[#9A7534]">
                Counting Down To Forever
              </p>
              <div className="mx-auto mt-5 grid max-w-xl grid-cols-4 gap-2.5 sm:gap-4">
                {countdownUnits.map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-xl border border-[#E7D8C0]/80 bg-[#FFFDFA]/85 px-2 py-3 sm:py-4 text-center shadow-[0_8px_22px_-16px_rgba(148,110,48,0.22)]"
                  >
                    <p className="font-serif-editorial text-2xl sm:text-3xl md:text-4xl font-normal tracking-wider text-[#8F6A29]">
                      {unit.value}
                    </p>
                    <p className="font-sans-luxury mt-1 text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#8B7C71]">
                      {unit.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
