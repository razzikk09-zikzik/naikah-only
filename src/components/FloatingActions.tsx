import React, { useState, useEffect } from 'react';
import { Link2, ArrowUp, Check, MessageCircle } from 'lucide-react';
import { getWhatsAppFullInvitationText } from '../utils/helpers';

export const FloatingActions: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const handleWhatsAppShare = () => {
    const text = getWhatsAppFullInvitationText();
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Toast Notification when link copied */}
      {copied && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#780D24] text-[#FFF4E5] border border-[#C99A54] px-5 py-2.5 rounded-full shadow-2xl text-xs sm:text-sm font-semibold flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4 text-[#DFBE82]" />
          <span>Invitation Link copied to clipboard!</span>
        </div>
      )}

      {/* Floating Buttons Bar (bottom-right) */}
      <div className="fixed bottom-5 right-4 sm:right-6 z-40 flex flex-col items-end gap-2.5">
        {/* Scroll To Top */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-[#FFF4E5] text-[#780D24] border border-[#C99A54]/60 shadow-md flex items-center justify-center hover:bg-white hover:scale-105 transition-all cursor-pointer"
            title="Scroll to top"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        {/* Copy Link Button */}
        <button
          onClick={handleCopyLink}
          className="group flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FFF4E5] hover:bg-white text-[#780D24] border border-[#C99A54] shadow-lg hover:shadow-xl transition-all cursor-pointer text-xs font-semibold"
          title="Copy Invitation Web Link"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-green-600" />
              <span className="text-green-700">Copied!</span>
            </>
          ) : (
            <>
              <Link2 className="w-4 h-4 text-[#C99A54]" />
              <span className="hidden sm:inline">Copy Link</span>
            </>
          )}
        </button>

        {/* Primary Floating WhatsApp Share Button */}
        <button
          onClick={handleWhatsAppShare}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebd5a] text-white font-semibold text-xs sm:text-sm shadow-xl hover:shadow-2xl transition-all transform hover:scale-105 cursor-pointer border border-white/30"
          title="Share Invitation via WhatsApp"
        >
          <MessageCircle className="w-5 h-5 fill-white text-[#25D366]" />
          <span>Share on WhatsApp</span>
        </button>
      </div>
    </>
  );
};
