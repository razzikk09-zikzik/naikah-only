import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Calendar } from 'lucide-react';
import { BismillahCalligraphy, GoldDivider, HangingLantern, CornerFloral } from './IslamicMotif';
import { WEDDING_DATA } from '../data/weddingDetails';

export const Hero: React.FC = () => {
  const handleOpenInvitation = () => {
    const nextSection = document.getElementById('couple-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[100vh] flex flex-col items-center justify-center pt-20 pb-16 px-4 overflow-hidden bg-gradient-to-b from-[#FFF4E5] via-[#FFF8EF] to-[#FFF4E5]">
      {/* Background Islamic Geometric Pattern (subtle SVG overlay) */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#780D24 1.5px, transparent 1.5px), radial-gradient(#C99A54 1.5px, #FFF4E5 1.5px)`,
          backgroundSize: '36px 36px',
          backgroundPosition: '0 0, 18px 18px',
        }}
      />

      {/* Ornate Corner Florals */}
      <CornerFloral position="top-left" />
      <CornerFloral position="top-right" />
      <CornerFloral position="bottom-left" />
      <CornerFloral position="bottom-right" />

      {/* Hanging Lanterns Left & Right */}
      <div className="absolute top-0 left-2 sm:left-6 md:left-12 hidden xs:block">
        <HangingLantern chainLength={70} delay={0} />
      </div>
      <div className="absolute top-0 right-2 sm:right-6 md:right-12 hidden xs:block">
        <HangingLantern chainLength={90} delay={1.5} />
      </div>

      {/* Central Islamic Mihrab Arch Container */}
      <div className="relative z-10 max-w-3xl w-full mx-auto my-auto py-8 sm:py-12 px-4 sm:px-10 rounded-[32px] sm:rounded-[48px] bg-white/60 backdrop-blur-md border border-[#C99A54]/40 shadow-[0_25px_60px_-15px_rgba(120,13,36,0.12),0_0_40px_rgba(201,154,84,0.15)] text-center">
        {/* Arch Top Curve Line */}
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#C99A54] to-transparent mx-auto mb-6" />

        {/* 1. Animated Bismillah & English Translation */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: 'easeOut' }}
        >
          <BismillahCalligraphy />
        </motion.div>

        {/* Delicate Gold Divider */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <GoldDivider className="my-5" />
        </motion.div>

        {/* 2. Arabic Quran Verse & Translation */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.4 }}
          className="max-w-xl mx-auto mb-6 px-3"
        >
          <p className="font-arabic text-xl sm:text-2xl md:text-3xl text-[#780D24] leading-relaxed drop-shadow-sm font-medium">
            {WEDDING_DATA.quranVerse.arabic}
          </p>
          <p className="font-heading italic text-xs sm:text-sm md:text-base text-[#641526]/85 mt-2.5 leading-relaxed">
            "{WEDDING_DATA.quranVerse.translation}"
          </p>
          <p className="text-[11px] sm:text-xs font-semibold tracking-widest uppercase text-[#C99A54] mt-1">
            ({WEDDING_DATA.quranVerse.reference})
          </p>
        </motion.div>

        {/* 3. Main Heading: Nikah Invitation */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="my-4"
        >
          <div className="inline-block px-4 py-1 rounded-full border border-[#C99A54]/50 bg-[#780D24]/5 text-[#780D24] text-xs sm:text-sm font-heading uppercase tracking-[0.25em] mb-3">
            In The Name Of Allah • Blessed Nikah
          </div>
          <h1 className="font-script text-4xl sm:text-6xl md:text-7xl text-[#780D24] tracking-wide leading-tight drop-shadow-[0_2px_8px_rgba(201,154,84,0.25)]">
            Nikah Invitation
          </h1>
        </motion.div>

        {/* 4. Couple Names */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.8 }}
          className="my-6 space-y-1.5"
        >
          <div className="font-title text-2xl sm:text-4xl md:text-5xl font-bold tracking-wide text-[#780D24]">
            {WEDDING_DATA.couple.bride.name}
          </div>
          
          <div className="flex items-center justify-center gap-3 my-2">
            <span className="h-[1px] w-10 sm:w-16 bg-[#C99A54]/60" />
            <span className="font-script text-3xl sm:text-4xl text-[#C99A54] px-1 font-bold">
              &
            </span>
            <span className="h-[1px] w-10 sm:w-16 bg-[#C99A54]/60" />
          </div>

          <div className="font-title text-2xl sm:text-4xl md:text-5xl font-bold tracking-wide text-[#780D24]">
            {WEDDING_DATA.couple.groom.name}
          </div>
        </motion.div>

        {/* Key Event Date Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="inline-flex flex-wrap items-center justify-center gap-2 bg-[#780D24]/10 border border-[#C99A54]/40 px-5 py-2.5 rounded-2xl my-3 text-xs sm:text-sm font-semibold text-[#780D24]"
        >
          <Calendar className="w-4 h-4 text-[#C99A54]" />
          <span>Nikah: Sunday, 27 December 2026 • 11:00 AM</span>
        </motion.div>

        {/* 5. Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="font-heading italic text-sm sm:text-lg text-[#641526]/90 max-w-lg mx-auto leading-relaxed mt-4 mb-8"
        >
          "With the grace of Allah and hearts filled with joy, we request your gracious presence at the blessed Nikah ceremony."
        </motion.p>

        {/* Action Button: Open Invitation */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1 }}
          className="flex items-center justify-center pt-2"
        >
          <button
            onClick={handleOpenInvitation}
            className="inline-flex items-center justify-center gap-2.5 px-9 py-3.5 rounded-full bg-gradient-to-r from-[#780D24] via-[#91122E] to-[#4B0918] text-[#FFF4E5] font-medium text-sm sm:text-base tracking-wider uppercase shadow-[0_10px_25px_-5px_rgba(120,13,36,0.5)] border border-[#C99A54] hover:shadow-[0_15px_30px_rgba(201,154,84,0.4)] transition-all duration-300 transform hover:-translate-y-0.5 gold-shimmer cursor-pointer group"
          >
            <span>Open Invitation</span>
            <ChevronDown className="w-4 h-4 text-[#DFBE82] group-hover:translate-y-1 transition-transform animate-bounce" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
