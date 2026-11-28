import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, User, GraduationCap, Briefcase, Building2 } from 'lucide-react';
import { GoldDivider } from './IslamicMotif';
import { WEDDING_DATA } from '../data/weddingDetails';

export const CoupleSection: React.FC = () => {
  const { bride, groom } = WEDDING_DATA.couple;

  return (
    <section id="couple-section" className="py-20 px-4 relative overflow-hidden bg-[#FFF4E5]">
      {/* Background soft glow circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#C99A54]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-[#C99A54] block mb-2">
            Joined in Love & Faith
          </span>
          <h2 className="font-title text-3xl sm:text-4xl md:text-5xl font-bold text-[#780D24]">
            The Bride & The Groom
          </h2>
          <GoldDivider className="my-4" />
          <p className="font-heading italic text-base sm:text-lg text-[#641526]/80 max-w-lg mx-auto">
            "And of His signs is that He created for you from yourselves mates that you may find tranquility in them"
          </p>
        </div>

        {/* Couple Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-stretch">
          
          {/* 1. BRIDE CARD */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="relative card-ivory rounded-3xl p-6 sm:p-8 flex flex-col justify-between border-2 border-[#C99A54]/40 hover:border-[#C99A54] transition-all duration-300 group shadow-lg text-center"
          >
            {/* Top Badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#780D24] to-[#91122E] text-[#FFF4E5] border border-[#C99A54] px-5 py-1 rounded-full text-xs font-semibold tracking-widest uppercase shadow-md flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#DFBE82]" />
              <span>The Bride</span>
            </div>

            <div className="pt-2">
              {/* Bride Icon / Arch Avatar */}
              <div className="w-20 h-20 mx-auto mt-4 mb-4 rounded-full bg-gradient-to-br from-[#FFF4E5] to-[#DFBE82]/40 border-2 border-[#C99A54] flex items-center justify-center text-[#780D24] shadow-inner group-hover:scale-105 transition-transform">
                <Heart className="w-9 h-9 fill-[#780D24]/15" />
              </div>

              {/* Bride Name & Title */}
              <h3 className="font-title text-2xl sm:text-3xl font-bold text-[#780D24]">
                {bride.name}
              </h3>
              
              <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-medium text-[#C99A54] mt-2">
                <GraduationCap className="w-4 h-4" />
                <span>{bride.degree}</span>
              </div>

              <div className="my-5 border-t border-[#C99A54]/30" />

              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#641526] bg-[#C99A54]/10 border border-[#C99A54]/25 px-4 py-2 rounded-2xl">
                  <Briefcase className="w-4 h-4 text-[#780D24] shrink-0" />
                  <span className="font-medium">{bride.designation}</span>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs text-[#780D24]/75 font-heading italic">
                  <Building2 className="w-3.5 h-3.5 text-[#C99A54]" />
                  <span>{bride.company}</span>
                </div>
              </div>
            </div>

            <div className="text-center mt-6 pt-4 border-t border-[#C99A54]/20">
              <span className="text-xs uppercase tracking-widest text-[#C99A54] font-semibold">
                Chennai, Tamil Nadu
              </span>
            </div>
          </motion.div>

          {/* 2. GROOM CARD */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            className="relative card-ivory rounded-3xl p-6 sm:p-8 flex flex-col justify-between border-2 border-[#C99A54]/40 hover:border-[#C99A54] transition-all duration-300 group shadow-lg text-center"
          >
            {/* Top Badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#780D24] to-[#91122E] text-[#FFF4E5] border border-[#C99A54] px-5 py-1 rounded-full text-xs font-semibold tracking-widest uppercase shadow-md flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#DFBE82]" />
              <span>The Groom</span>
            </div>

            <div className="pt-2">
              {/* Groom Icon / Arch Avatar */}
              <div className="w-20 h-20 mx-auto mt-4 mb-4 rounded-full bg-gradient-to-br from-[#FFF4E5] to-[#DFBE82]/40 border-2 border-[#C99A54] flex items-center justify-center text-[#780D24] shadow-inner group-hover:scale-105 transition-transform">
                <User className="w-9 h-9 text-[#780D24]" />
              </div>

              {/* Groom Name & Title */}
              <h3 className="font-title text-2xl sm:text-3xl font-bold text-[#780D24]">
                {groom.name}
              </h3>
              
              <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-medium text-[#C99A54] mt-2">
                <GraduationCap className="w-4 h-4" />
                <span>{groom.degree}</span>
              </div>

              <div className="my-5 border-t border-[#C99A54]/30" />

              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#641526] bg-[#C99A54]/10 border border-[#C99A54]/25 px-4 py-2 rounded-2xl">
                  <Briefcase className="w-4 h-4 text-[#780D24] shrink-0" />
                  <span className="font-medium">{groom.designation}</span>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs text-[#780D24]/75 font-heading italic">
                  <Building2 className="w-3.5 h-3.5 text-[#C99A54]" />
                  <span>{groom.company}</span>
                </div>
              </div>
            </div>

            <div className="text-center mt-6 pt-4 border-t border-[#C99A54]/20">
              <span className="text-xs uppercase tracking-widest text-[#C99A54] font-semibold">
                Dubai, United Arab Emirates
              </span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
