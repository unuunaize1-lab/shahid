import React from 'react';
import { invitation } from '@/config/invitation';
import styles from './RSVPSection.module.css';

export const RSVPSection: React.FC = () => {
  const { rsvp, event, venue } = invitation;

  // WhatsApp Link Generation
  const getWhatsAppUrl = () => {
    if (!rsvp.whatsappNumber) return null;
    const cleanNumber = rsvp.whatsappNumber.replace(/[^0-9]/g, '');
    const message = rsvp.customMessage || `Hello! Thank you for inviting me to your house-warming ceremony at ${venue.name}. I would be happy to join you.`;
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
  };

  // .ics Calendar Download Generator
  const handleDownloadIcs = () => {
    const startIso = event.isoDateTime.replace(/[-:]/g, '').split('.')[0];
    // Create 3.5 hour duration for event
    const startDateObj = new Date(event.isoDateTime);
    const endDateObj = new Date(startDateObj.getTime() + 3.5 * 60 * 60 * 1000);
    const endIso = endDateObj.toISOString().replace(/[-:]/g, '').split('.')[0];

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//House Warming Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `SUMMARY:${event.title} - ${venue.name}`,
      `DESCRIPTION:Join us for the house warming ceremony at ${venue.name}, ${venue.tower} ${venue.apartment}.`,
      `LOCATION:${venue.fullAddress}`,
      `DTSTART:${startIso}`,
      `DTEND:${endIso}`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', 'house-warming-invitation.ics');
    document.body.appendChild(link);
    link.click();
    if (document.body.contains(link)) {
      document.body.removeChild(link);
    }
  };

  const whatsappUrl = getWhatsAppUrl();

  return (
    <section id="rsvp" className={`section-padding ${styles.rsvpSection}`}>
      <div className="max-width-container">
        <div className={styles.container}>
          <span className={styles.badge}>RESERVE YOUR PRESENCE</span>
          <h2 className={styles.title}>WE&apos;D LOVE TO SEE YOU</h2>
          <p className={styles.quote}>
            &ldquo;Your presence would make this new beginning even more special.&rdquo;
          </p>

          <div className={styles.actions}>
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappBtn}
              >
                <svg className={styles.btnIcon} viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                RSVP ON WHATSAPP
              </a>
            )}

            <button
              onClick={handleDownloadIcs}
              className={styles.calendarBtn}
              type="button"
            >
              <svg className={styles.btnIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              ADD TO CALENDAR
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
