import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ isPlaying, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      type="button"
      className={`group flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs sm:text-sm font-medium transition-all duration-300 shadow-sm cursor-pointer ${
        isPlaying
          ? 'bg-[#780D24] text-[#DFBE82] border-[#C99A54] shadow-[#780D24]/20'
          : 'bg-[#FFF4E5]/90 text-[#780D24] border-[#C99A54]/50 hover:bg-[#FFF4E5] hover:border-[#C99A54]'
      }`}
      title={isPlaying ? 'Pause background song' : 'Play background song'}
      aria-label="Toggle background music"
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-4 h-4 animate-pulse text-[#DFBE82]" />
          <span className="hidden sm:inline">Music Playing</span>
          <span className="sm:hidden">Music</span>
        </>
      ) : (
        <>
          <VolumeX className="w-4 h-4 text-[#780D24]" />
          <span className="hidden sm:inline">Play Song</span>
          <span className="sm:hidden">Music</span>
        </>
      )}
    </button>
  );
};
