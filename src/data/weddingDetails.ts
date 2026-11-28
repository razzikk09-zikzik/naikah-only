export interface EventInfo {
  id: 'nikah';
  title: string;
  badge: string;
  dateStr: string;
  timeStr: string;
  targetDate: string; // ISO string for countdown
  venue: string;
  address: string;
  googleMapsUrl: string;
  directionsUrl: string;
  calendarTitle: string;
  calendarDetails: string;
  startDateIso: string; // for calendar (UTC)
  endDateIso: string;   // for calendar (UTC)
}

export const WEDDING_DATA = {
  couple: {
    bride: {
      name: "S. Shahis Fathima",
      degree: "B.Tech IT",
      designation: "SAP Senior Executive – Casagrand",
      company: "Casagrand • Chennai",
    },
    groom: {
      name: "A. Khalid Basha",
      degree: "B.Com, MBA",
      designation: "General Accountant – Orfan Farid Trading, Dubai",
      company: "Orfan Farid Trading • Dubai",
    },
  },
  nikah: {
    id: 'nikah' as const,
    title: "Nikah Ceremony",
    badge: "Blessed Nikah",
    dateStr: "Sunday, 27 December 2026",
    timeStr: "11:00 AM",
    // 27 Dec 2026 11:00 AM IST (UTC+5:30)
    targetDate: "2026-12-27T11:00:00+05:30",
    venue: "Singapore Marriage Hall",
    address: "20, Kennet Lane, Egmore, Chennai – 600 008",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Singapore+Marriage+Hall+20+Kennet+Lane+Egmore+Chennai+600008",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Singapore+Marriage+Hall+20+Kennet+Lane+Egmore+Chennai+600008",
    calendarTitle: "Nikah: S. Shahis Fathima & A. Khalid Basha",
    calendarDetails: "Nikah Ceremony of S. Shahis Fathima and A. Khalid Basha at Singapore Marriage Hall, Egmore, Chennai.",
    startDateIso: "20261227T053000Z", // 11:00 AM IST is 05:30 AM UTC
    endDateIso: "20261227T093000Z",   // 03:00 PM IST is 09:30 AM UTC
  },
  contacts: {
    brotherName: "Syed Burhan",
    brotherDegree: "B.Tech (Automobile)",
    phonePrimary: "7200030322",
    phoneSecondary: "9677055878",
    rsvpWhatsAppNumber: "9677055878",
  },
  quranVerse: {
    arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
    translation: "Our Lord, grant us from among our spouses and offspring comfort to our eyes, and make us an example for the righteous.",
    reference: "Surah Al-Furqan 25:74",
  },
  duaBlessing: {
    arabic: "بَارَكَ اللَّهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    translation: "May Allah bless you both, bless your union, and bring you together in goodness.",
  },
};
