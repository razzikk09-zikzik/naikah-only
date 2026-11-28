import React from 'react';
import { Heart, Phone, MessageSquare, Sparkles, ExternalLink } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingDetails';
import { GoldDivider } from './IslamicMotif';

export const Footer: React.FC = () => {
  const { contacts, duaBlessing } = WEDDING_DATA;

  return (
    <footer id="footer-section" className="relative bg-gradient-to-b from-[#780D24] via-[#5C0A1C] to-[#380612] text-[#FFF4E5] pt-16 pb-24 sm:pb-16 px-4 overflow-hidden border-t-4 border-[#C99A54]">
      {/* Decorative Islamic arch background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-[#C99A54]/15 rounded-b-full blur-2xl pointer-events-none" />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        {/* Heart / Dua Crest */}
        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#FFF4E5]/10 border border-[#C99A54] flex items-center justify-center text-[#DFBE82]">
          <Heart className="w-6 h-6 fill-[#C99A54]/30" />
        </div>

        {/* Closing Blessings Arabic */}
        <div className="mb-8">
          <p className="font-arabic text-2xl sm:text-3xl md:text-4xl text-[#DFBE82] leading-relaxed drop-shadow-md">
            {duaBlessing.arabic}
          </p>
          <p className="font-heading italic text-sm sm:text-lg text-[#FFF4E5]/90 mt-3 max-w-lg mx-auto">
            "{duaBlessing.translation}"
          </p>
        </div>

        <GoldDivider className="my-8" />

        {/* Family and Brother of the Bride Attribution */}
        <div className="space-y-2 mb-8">
          <p className="font-heading italic text-base sm:text-lg text-[#DFBE82]">
            With love, duas and blessings from:
          </p>
          <h3 className="font-title text-xl sm:text-2xl font-bold tracking-wide text-white">
            Family and Brother of the Bride
          </h3>
          <p className="font-heading text-lg sm:text-xl font-bold text-[#DFBE82] tracking-wider">
            {contacts.brotherName}
          </p>
          <p className="text-xs uppercase tracking-widest text-[#FFF4E5]/75">
            {contacts.brotherDegree}
          </p>

          {/* Contact buttons: Call and WhatsApp */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-medium pt-4">
            <a
              href={`tel:${contacts.phonePrimary}`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FFF4E5]/10 hover:bg-[#FFF4E5]/20 border border-[#C99A54]/50 text-white transition-colors cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-[#DFBE82]" />
              <span>Call: {contacts.phonePrimary}</span>
            </a>

            <a
              href={`https://wa.me/91${contacts.phonePrimary}?text=${encodeURIComponent(
                'Assalamu Alaikum Syed Burhan, sending heartiest congratulations for the Nikah ceremony of S. Shahis Fathima & A. Khalid Basha!'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1ebd5a] text-white transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp Message</span>
            </a>

            <a
              href={`tel:${contacts.phoneSecondary}`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FFF4E5]/10 hover:bg-[#FFF4E5]/20 border border-[#C99A54]/50 text-white transition-colors cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-[#DFBE82]" />
              <span>Call: {contacts.phoneSecondary}</span>
            </a>
          </div>
        </div>

        {/* Final Quote */}
        <div className="pt-6 border-t border-[#C99A54]/30 space-y-3">
          <p className="font-heading italic text-xs sm:text-sm text-[#DFBE82]/90 max-w-md mx-auto">
            "May Allah accept our intentions and make this union a source of happiness for all."
          </p>
          <p className="text-[10px] text-[#FFF4E5]/50 uppercase tracking-widest">
            Nikah: 27 December 2026 • Chennai
          </p>
          
          {/* Highlighted Credit Link: website made by zikzikstudio with radiant golden glow */}
          <div className="pt-6 flex flex-col items-center">
            <div className="relative inline-flex group">
              {/* Outer Ambient Golden Aura */}
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-full bg-gradient-to-r from-[#C99A54] via-[#FFE5A3] to-[#C99A54] opacity-55 blur-md group-hover:opacity-95 group-hover:blur-lg transition-all duration-500 animate-pulse"
              />
              <a
                href="https://zikzik-works.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#4B0918] via-[#6B1024] to-[#4B0918] hover:from-[#5C0A1C] hover:via-[#7E122A] hover:to-[#5C0A1C] border border-[#DFBE82] hover:border-[#FFF4E5] text-[#FFF4E5] text-xs sm:text-sm font-medium tracking-wide studio-glow gold-shimmer transition-all duration-300 transform hover:-translate-y-0.5 hover:scale-[1.03]"
              >
                <Sparkles className="w-4 h-4 text-[#FFE5A3] shrink-0 group-hover:rotate-12 transition-transform" />
                <span>
                  Website made by{' '}
                  <strong className="font-bold text-[#FFE5A3] group-hover:text-white underline decoration-[#DFBE82] decoration-2 underline-offset-4 tracking-wider">
                    zikzikstudio
                  </strong>
                </span>
                <ExternalLink className="w-3.5 h-3.5 text-[#DFBE82] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
