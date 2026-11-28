import type { EventInfo } from '../data/weddingDetails';
import { WEDDING_DATA } from '../data/weddingDetails';

export function getGoogleCalendarUrl(event: EventInfo): string {
  const baseUrl = 'https://calendar.google.com/calendar/render';
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.calendarTitle,
    dates: `${event.startDateIso}/${event.endDateIso}`,
    details: `${event.calendarDetails}\n\nVenue: ${event.venue}\nAddress: ${event.address}\n\nLocation: ${event.googleMapsUrl}`,
    location: `${event.venue}, ${event.address}`,
  });
  return `${baseUrl}?${params.toString()}`;
}

export function downloadIcsFile(event: EventInfo): void {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Nikah Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `SUMMARY:${event.calendarTitle}`,
    `DESCRIPTION:${event.calendarDetails.replace(/\n/g, '\\n')}`,
    `LOCATION:${event.venue}, ${event.address}`,
    `DTSTART:${event.startDateIso}`,
    `DTEND:${event.endDateIso}`,
    'STATUS:CONFIRMED',
    'SEQUENCE:0',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${event.id}-wedding-invitation.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getWhatsAppFullInvitationText(): string {
  const url = typeof window !== 'undefined' ? window.location.href : 'https://naikah-only.vercel.app/';
  return `بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ

✨ *Nikah Invitation* ✨

With the grace of Allah and hearts filled with joy, we cordially invite you and your family to the blessed Nikah ceremony of:

👰 *S. Shahis Fathima* (B.Tech IT)
&
🤵 *A. Khalid Basha* (B.Com, MBA)

═════════════════════
💍 *NIKAH CEREMONY*
📅 *Date:* Sunday, 27 December 2026
⏰ *Time:* 11:00 AM
📍 *Venue:* Singapore Marriage Hall
📌 *Address:* 20, Kennet Lane, Egmore, Chennai – 600 008
🗺️ *Google Maps:* ${WEDDING_DATA.nikah.googleMapsUrl}

═════════════════════
With love, duas and blessings from:
Family and Brother of the Bride
*Syed Burhan* (7200030322 / 9677055878)

💌 *Open Interactive Digital Invitation:*
${url}

"May Allah bless this union and grant happiness to all."`;
}

export function getWhatsAppSingleEventText(event: EventInfo): string {
  const url = typeof window !== 'undefined' ? window.location.href : 'https://naikah-only.vercel.app/';
  return `✨ *Invitation to ${event.title}* ✨

Couples: *S. Shahis Fathima & A. Khalid Basha*

📅 *Date:* ${event.dateStr}
⏰ *Time:* ${event.timeStr}
📍 *Venue:* ${event.venue}
📌 *Address:* ${event.address}

🗺️ *Google Maps Location:*
${event.googleMapsUrl}

📱 *View Full Invitation:*
${url}`;
}

export interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export function calculateCountdown(targetDateIso: string): CountdownValues {
  const targetTime = new Date(targetDateIso).getTime();
  const now = new Date().getTime();
  const diff = targetTime - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds, isPast: false };
}
