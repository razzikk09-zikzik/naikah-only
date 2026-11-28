import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Clock, Share2, ExternalLink, Check, Download } from 'lucide-react';
import type { EventInfo } from '../data/weddingDetails';
import { WEDDING_DATA } from '../data/weddingDetails';
import { getGoogleCalendarUrl, downloadIcsFile, getWhatsAppSingleEventText } from '../utils/helpers';
import { GoldDivider } from './IslamicMotif';

interface EventCardProps {
  event: EventInfo;
  badgeBg: string;
}

const EventCard: React.FC<EventCardProps> = ({ event, badgeBg }) => {
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    const text = getWhatsAppSingleEventText(event);
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(event.googleMapsUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8 }}
      className="card-ivory rounded-3xl p-6 sm:p-8 flex flex-col justify-between border-2 border-[#C99A54]/40 hover:border-[#C99A54] shadow-xl relative overflow-hidden transition-all duration-300"
    >
      {/* Top Banner Ribbon */}
      <div className="flex items-center justify-between mb-5">
        <span className={`${badgeBg} text-[#FFF4E5] text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-md border border-[#C99A54]/40`}>
          {event.title}
        </span>
        <span className="text-xs font-semibold text-[#780D24] bg-[#FFF4E5] px-3 py-1 rounded-full border border-[#C99A54]/30">
          Chennai
        </span>
      </div>

      <div>
        {/* Prominent Date & Time */}
        <div className="bg-[#FFF4E5]/90 rounded-2xl p-5 border border-[#C99A54]/35 mb-5 space-y-3">
          <div className="flex items-start gap-3 text-[#780D24]">
            <Calendar className="w-6 h-6 text-[#C99A54] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs uppercase font-bold tracking-widest text-[#C99A54]">
                Date
              </p>
              <p className="font-title text-xl sm:text-2xl font-bold text-[#780D24]">
                {event.dateStr}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-[#780D24] pt-2 border-t border-[#C99A54]/20">
            <Clock className="w-5 h-5 text-[#C99A54] shrink-0" />
            <div>
              <p className="text-xs uppercase font-bold tracking-widest text-[#C99A54]">
                Time
              </p>
              <p className="font-heading text-lg sm:text-xl font-bold text-[#641526]">
                {event.timeStr}
              </p>
            </div>
          </div>
        </div>

        {/* Venue & Address */}
        <div className="bg-[#FFF4E5]/70 rounded-2xl p-5 border border-[#C99A54]/25 mb-6 space-y-2">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#780D24] shrink-0 mt-1" />
            <div>
              <p className="text-xs uppercase font-bold tracking-wider text-[#C99A54]">
                Venue & Address
              </p>
              <h4 className="font-title text-lg sm:text-xl font-bold text-[#780D24] leading-snug mt-0.5">
                {event.venue}
              </h4>
              <p className="text-xs sm:text-sm text-[#641526]/85 mt-1 leading-relaxed">
                {event.address}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Functional Buttons */}
      <div className="space-y-2.5 pt-3 border-t border-[#C99A54]/25">
        {/* 1. View on Google Maps */}
        <a
          href={event.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#780D24] hover:bg-[#4B0918] text-[#FFF4E5] font-semibold text-xs sm:text-sm tracking-wide transition-all duration-300 shadow-md hover:shadow-lg border border-[#C99A54]/50 group cursor-pointer"
        >
          <MapPin className="w-4 h-4 text-[#DFBE82] group-hover:scale-110 transition-transform" />
          <span>View Nikah Venue on Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#DFBE82]/80" />
        </a>

        {/* Calendar Buttons Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {/* Add to Google Calendar */}
          <a
            href={getGoogleCalendarUrl(event)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/80 hover:bg-white text-[#780D24] text-xs font-semibold border border-[#C99A54]/50 hover:border-[#C99A54] transition-colors shadow-sm"
          >
            <Calendar className="w-3.5 h-3.5 text-[#C99A54]" />
            <span>Add to Calendar</span>
          </a>

          {/* Download Apple / Outlook .ics */}
          <button
            onClick={() => downloadIcsFile(event)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/80 hover:bg-white text-[#780D24] text-xs font-semibold border border-[#C99A54]/50 hover:border-[#C99A54] transition-colors shadow-sm cursor-pointer"
            title="Download .ics for Apple Calendar / Outlook"
          >
            <Download className="w-3.5 h-3.5 text-[#C99A54]" />
            <span>Download iCal (.ics)</span>
          </button>
        </div>

        {/* Share Details Button */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={handleShare}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] text-xs font-semibold border border-[#25D366]/30 transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share on WhatsApp</span>
          </button>

          <button
            onClick={handleCopyLink}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/70 hover:bg-white text-[#641526] text-xs font-semibold border border-[#C99A54]/40 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-green-600" />
                <span className="text-green-700 font-semibold">Copied Map!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5 text-[#C99A54]" />
                <span>Copy Map Link</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export const EventsSection: React.FC = () => {
  return (
    <section id="ceremonies-section" className="py-20 px-4 bg-[#FFF4E5] relative">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-[#C99A54] block mb-2">
            Sacred Celebration
          </span>
          <h2 className="font-title text-3xl sm:text-4xl md:text-5xl font-bold text-[#780D24]">
            Nikah Ceremony & Venue
          </h2>
          <GoldDivider className="my-4" />
          <p className="font-heading italic text-base sm:text-lg text-[#641526]/80 max-w-lg mx-auto">
            Please join our joyous celebration and bless the newlyweds with your prayers and presence.
          </p>
        </div>

        {/* Single Centered Nikah Event Card */}
        <div className="max-w-lg mx-auto">
          <EventCard
            event={WEDDING_DATA.nikah}
            badgeBg="bg-[#780D24]"
          />
        </div>
      </div>
    </section>
  );
};
