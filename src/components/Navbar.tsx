import React, { useState, useEffect } from 'react';
import { Bookmark, Sparkles, Heart } from 'lucide-react';
import { AudioPlayer } from './AudioPlayer';

interface NavbarProps {
  petalsEnabled: boolean;
  setPetalsEnabled: (enabled: boolean) => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  petalsEnabled,
  setPetalsEnabled,
  isMusicPlaying,
  onToggleMusic,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FFF4E5]/95 backdrop-blur-md shadow-md border-b border-[#C99A54]/25 py-2.5'
          : 'bg-transparent py-3 sm:py-4'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-2">
        {/* Left: Romantic Wedding branding */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-1.5 group text-left cursor-pointer"
        >
          <span className="font-title italic text-base sm:text-xl font-bold text-[#780D24] group-hover:text-[#4B0918] transition-colors">
            Our Wedding
          </span>
          <Heart className="w-3.5 h-3.5 text-[#C99A54] fill-[#C99A54]/30 group-hover:scale-110 transition-transform" />
        </button>

        {/* Center / Navigation items (desktop) */}
        <nav className="hidden md:flex items-center gap-6 text-xs sm:text-sm font-medium tracking-wide text-[#780D24]">
          <button
            onClick={() => scrollToSection('couple-section')}
            className="hover:text-[#C99A54] transition-colors cursor-pointer"
          >
            The Couple
          </button>
          <button
            onClick={() => scrollToSection('ceremonies-section')}
            className="hover:text-[#C99A54] transition-colors cursor-pointer"
          >
            Ceremony & Venue
          </button>
          <button
            onClick={() => scrollToSection('countdown-section')}
            className="hover:text-[#C99A54] transition-colors cursor-pointer"
          >
            Countdown
          </button>
          <button
            onClick={() => scrollToSection('footer-section')}
            className="hover:text-[#C99A54] transition-colors cursor-pointer font-semibold"
          >
            Family & Blessings
          </button>
        </nav>

        {/* Right side controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Audio controller */}
          <AudioPlayer isPlaying={isMusicPlaying} onToggle={onToggleMusic} />

          {/* Toggle Rose Petals */}
          <button
            onClick={() => setPetalsEnabled(!petalsEnabled)}
            type="button"
            className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-full border text-xs flex items-center gap-1 transition-all cursor-pointer ${
              petalsEnabled
                ? 'bg-[#780D24]/10 border-[#C99A54] text-[#780D24]'
                : 'bg-transparent border-[#C99A54]/40 text-[#641526]/70 hover:border-[#C99A54]'
            }`}
            title={petalsEnabled ? 'Turn off falling rose petals' : 'Turn on falling rose petals'}
            aria-label="Toggle falling rose petals"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C99A54]" />
            <span className="hidden lg:inline">{petalsEnabled ? 'Petals On' : 'Petals Off'}</span>
          </button>

          {/* Save the Date button */}
          <button
            onClick={() => scrollToSection('ceremonies-section')}
            className="flex items-center gap-1.5 bg-[#780D24] hover:bg-[#4B0918] text-[#FFF4E5] border border-[#C99A54] text-xs sm:text-sm font-medium px-3.5 sm:px-4 py-1.5 rounded-full transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer group"
          >
            <Bookmark className="w-3.5 h-3.5 text-[#DFBE82] group-hover:scale-110 transition-transform" />
            <span className="whitespace-nowrap">Save the Date</span>
          </button>
        </div>
      </div>
    </header>
  );
};
