import React from 'react';

// Ornate divider with gold floral rosette
export const GoldDivider: React.FC<{ className?: string; text?: string }> = ({ className = '', text }) => (
  <div className={`flex items-center justify-center gap-3 my-4 ${className}`}>
    <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-r from-transparent via-[#C99A54] to-[#C99A54]" />
    <div className="flex items-center gap-1.5 text-[#C99A54]">
      <span className="text-xs">✦</span>
      <span className="w-2 h-2 rotate-45 border border-[#C99A54] bg-[#FFF4E5] inline-block" />
      {text ? <span className="font-heading text-sm px-2 tracking-widest uppercase text-[#780D24]">{text}</span> : null}
      <span className="w-2 h-2 rotate-45 border border-[#C99A54] bg-[#FFF4E5] inline-block" />
      <span className="text-xs">✦</span>
    </div>
    <div className="h-[1px] w-12 sm:w-20 bg-gradient-to-l from-transparent via-[#C99A54] to-[#C99A54]" />
  </div>
);

// Hanging Lantern with subtle animation
export const HangingLantern: React.FC<{ className?: string; chainLength?: number; delay?: number }> = ({
  className = '',
  chainLength = 60,
  delay = 0,
}) => (
  <div
    className={`flex flex-col items-center pointer-events-none ${className}`}
    style={{ animationDelay: `${delay}s` }}
  >
    {/* Hanging chain */}
    <div
      className="w-[1.5px] bg-gradient-to-b from-[#C99A54]/80 to-[#C99A54]"
      style={{ height: `${chainLength}px` }}
    />
    
    {/* Lantern SVG */}
    <svg
      width="44"
      height="80"
      viewBox="0 0 44 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow-[0_4px_12px_rgba(201,154,84,0.4)] animate-gentle-pulse"
    >
      {/* Top cap ring */}
      <circle cx="22" cy="5" r="3.5" stroke="#C99A54" strokeWidth="1.5" />
      <path d="M14 10C14 10 18 8 22 8C26 8 30 10 30 10L33 16H11L14 10Z" fill="#C99A54" />
      
      {/* Dome */}
      <path
        d="M10 16C10 16 12 24 22 24C32 24 34 16 34 16H10Z"
        fill="url(#lanternGold)"
        stroke="#C99A54"
        strokeWidth="1"
      />
      
      {/* Glass Body with candle glow */}
      <rect
        x="11"
        y="24"
        width="22"
        height="32"
        rx="2"
        fill="url(#candleGlow)"
        stroke="#C99A54"
        strokeWidth="1.2"
      />
      {/* Lattice grid lines */}
      <line x1="22" y1="24" x2="22" y2="56" stroke="#C99A54" strokeWidth="0.8" opacity="0.6" />
      <line x1="11" y1="40" x2="33" y2="40" stroke="#C99A54" strokeWidth="0.8" opacity="0.6" />
      <line x1="11" y1="24" x2="33" y2="56" stroke="#C99A54" strokeWidth="0.6" opacity="0.4" />
      <line x1="11" y1="56" x2="33" y2="24" stroke="#C99A54" strokeWidth="0.6" opacity="0.4" />
      
      {/* Inner flame */}
      <ellipse cx="22" cy="40" rx="3.5" ry="6.5" fill="#FFE599" opacity="0.9" />
      <circle cx="22" cy="41" r="2" fill="#FFFFFF" />

      {/* Base */}
      <path d="M11 56L9 62H35L33 56H11Z" fill="#C99A54" />
      <path d="M16 62L22 72L28 62H16Z" fill="url(#lanternGold)" stroke="#C99A54" strokeWidth="0.8" />
      <circle cx="22" cy="74" r="1.5" fill="#C99A54" />

      <defs>
        <linearGradient id="lanternGold" x1="0" y1="0" x2="44" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DFBE82" />
          <stop offset="0.5" stopColor="#C99A54" />
          <stop offset="1" stopColor="#9A6F2E" />
        </linearGradient>
        <radialGradient id="candleGlow" cx="0.5" cy="0.5" r="0.5" fx="0.5" fy="0.5">
          <stop offset="0%" stopColor="#FFF9E6" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#F9DF98" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#C99A54" stopOpacity="0.25" />
        </radialGradient>
      </defs>
    </svg>
  </div>
);

// Bismillah Calligraphy Component
export const BismillahCalligraphy: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`text-center select-none ${className}`}>
    <div className="font-arabic text-3xl sm:text-4xl md:text-5xl text-[#780D24] leading-relaxed tracking-wider drop-shadow-[0_2px_4px_rgba(201,154,84,0.3)]">
      بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
    </div>
    <p className="font-heading italic text-xs sm:text-sm md:text-base text-[#641526]/80 mt-1 tracking-wide">
      In the name of Allah, the Most Gracious, the Most Merciful
    </p>
  </div>
);

// Corner Floral Ornament
export const CornerFloral: React.FC<{ position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'; className?: string }> = ({
  position,
  className = '',
}) => {
  const rotationMap = {
    'top-left': 'rotate-0 top-0 left-0',
    'top-right': 'rotate-90 top-0 right-0',
    'bottom-right': 'rotate-180 bottom-0 right-0',
    'bottom-left': '-rotate-90 bottom-0 left-0',
  };

  return (
    <div className={`absolute pointer-events-none w-20 h-20 sm:w-28 sm:h-28 z-0 opacity-70 ${rotationMap[position]} ${className}`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Decorative corner curve */}
        <path d="M0 0 C40 0 80 40 80 80" stroke="#C99A54" strokeWidth="1.5" strokeDasharray="3 2" fill="none" />
        <path d="M0 0 C30 0 60 30 60 60" stroke="#780D24" strokeWidth="1" fill="none" opacity="0.6" />
        {/* Flower / Rose petals */}
        <circle cx="28" cy="28" r="8" fill="#780D24" opacity="0.75" />
        <circle cx="28" cy="28" r="4" fill="#C99A54" opacity="0.8" />
        <path d="M28 20 C24 12 32 12 28 20" fill="#4B0918" />
        <path d="M20 28 C12 24 12 32 20 28" fill="#4B0918" />
        <path d="M28 36 C24 44 32 44 28 36" fill="#4B0918" />
        <path d="M36 28 C44 24 44 32 36 28" fill="#4B0918" />
        {/* Leaves */}
        <path d="M38 18 C46 14 44 24 38 18" fill="#587052" opacity="0.8" />
        <path d="M18 38 C14 46 24 44 18 38" fill="#587052" opacity="0.8" />
      </svg>
    </div>
  );
};

