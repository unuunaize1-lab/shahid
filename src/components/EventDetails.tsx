import React from 'react';
import { invitation } from '@/config/invitation';
import styles from './EventDetails.module.css';

export const EventDetails: React.FC = () => {
  const { event, venue } = invitation;

  return (
    <section id="details" className={`section-padding ${styles.detailsSection}`}>
      <div className="max-width-container">
        <div className={styles.header}>
          <span className={styles.badge}>CEREMONY DETAILS</span>
          <h2 className={styles.title}>THE DAY WE OPEN OUR DOORS</h2>
          <div className="animated-divider" />
        </div>

        <div className={styles.grid}>
          {/* Date Card */}
          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </div>
            <h3 className={styles.cardLabel}>DATE</h3>
            <p className={styles.cardValue}>{event.formattedDate}</p>
            <p className={styles.cardSubtext}>{event.timezone}</p>
          </div>

          {/* Time Card */}
          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </div>
            <h3 className={styles.cardLabel}>TIME</h3>
            <p className={styles.cardValue}>{event.time}</p>
            <p className={styles.cardSubtext}>Morning Ceremony & Lunch</p>
          </div>

          {/* Venue Card */}
          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
              </svg>
            </div>
            <h3 className={styles.cardLabel}>VENUE</h3>
            <p className={styles.cardValueMain}>{venue.name}</p>
            <p className={styles.cardDetail}>{venue.tower} · {venue.apartment}</p>
            <p className={styles.cardDetail}>{venue.development}</p>
            <p className={styles.cardDetail}>{venue.city}, {venue.state}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
