import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Heart } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingDetails';
import { calculateCountdown } from '../utils/helpers';
import type { CountdownValues } from '../utils/helpers';
import { GoldDivider } from './IslamicMotif';

const CountdownUnit: React.FC<{ value: number; label: string }> = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <div className="w-14 sm:w-20 h-16 sm:h-20 rounded-2xl bg-gradient-to-b from-[#FFF4E5] to-[#FCECD7] border border-[#C99A54]/50 shadow-inner flex items-center justify-center">
      <span className="font-title text-2xl sm:text-4xl font-bold text-[#780D24] tabular-nums">
        {String(value).padStart(2, '0')}
      </span>
    </div>
    <span className="text-[10px] sm:text-xs font-semibold tracking-widest uppercase text-[#780D24]/80 mt-2">
      {label}
    </span>
  </div>
);

export const CountdownSection: React.FC = () => {
  const [nikahTime, setNikahTime] = useState<CountdownValues>(
    calculateCountdown(WEDDING_DATA.nikah.targetDate)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setNikahTime(calculateCountdown(WEDDING_DATA.nikah.targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="countdown-section" className="py-20 px-4 bg-gradient-to-b from-[#FFF4E5] via-[#FFF9F2] to-[#FFF4E5] relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full border border-[#C99A54]/40 bg-white/70 text-xs font-medium text-[#780D24] mb-3">
            <Clock className="w-3.5 h-3.5 text-[#C99A54]" />
            <span>Counting Down The Moments</span>
          </div>
          <h2 className="font-title text-3xl sm:text-4xl md:text-5xl font-bold text-[#780D24]">
            Until We Celebrate
          </h2>
          <GoldDivider className="my-4" />
          <p className="font-heading italic text-sm sm:text-base text-[#641526]/80 max-w-md mx-auto">
            Every moment brings us closer to this sacred milestone in the presence of our loved ones.
          </p>
        </div>

        {/* Single Centered Nikah Countdown */}
        <div className="max-w-lg mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="card-ivory rounded-3xl p-6 sm:p-8 text-center relative border border-[#C99A54]/40 shadow-lg"
          >
            <div className="inline-block bg-[#780D24] text-[#FFF4E5] text-xs font-semibold px-4 py-1 rounded-full tracking-wider uppercase mb-3 border border-[#C99A54]/50">
              Nikah Ceremony
            </div>
            <h3 className="font-title text-xl sm:text-2xl font-bold text-[#780D24]">
              {WEDDING_DATA.nikah.dateStr}
            </h3>
            <p className="text-xs text-[#C99A54] font-medium tracking-wide mt-1 mb-6">
              {WEDDING_DATA.nikah.timeStr} • IST (Chennai)
            </p>

            {nikahTime.isPast ? (
              <div className="py-6 px-4 rounded-2xl bg-[#780D24]/5 border border-[#C99A54]/30">
                <Heart className="w-8 h-8 text-[#780D24] mx-auto mb-2 fill-[#780D24]/20 animate-pulse" />
                <p className="font-heading text-lg sm:text-xl italic font-semibold text-[#780D24]">
                  "May Allah bless this beautiful occasion."
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-sm mx-auto">
                <CountdownUnit value={nikahTime.days} label="Days" />
                <CountdownUnit value={nikahTime.hours} label="Hours" />
                <CountdownUnit value={nikahTime.minutes} label="Mins" />
                <CountdownUnit value={nikahTime.seconds} label="Secs" />
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
