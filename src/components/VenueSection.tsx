import React, { useState } from 'react';
import { invitation } from '@/config/invitation';
import styles from './VenueSection.module.css';

export const VenueSection: React.FC = () => {
  const { venue } = invitation;
  const [showToast, setShowToast] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(venue.fullAddress);
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 3000);
    } catch (err) {
      console.error('Failed to copy address:', err);
    }
  };

  return (
    <section id="venue" className={`section-padding ${styles.venueSection}`}>
      <div className="max-width-container">
        <div className={styles.container}>
          <span className={styles.badge}>LOCATION & ADDRESS</span>
          <h2 className={styles.title}>COME HOME</h2>
          <div className="animated-divider" />

          <div className={styles.addressCard}>
            <div className={styles.buildingName}>{venue.name}</div>
            <div className={styles.unitDetails}>{venue.tower} — {venue.apartment}</div>
            <div className={styles.subLocality}>{venue.development}</div>
            <div className={styles.cityState}>{venue.city}, {venue.state}</div>
            <div className={styles.country}>{venue.country}</div>

            <div className={styles.actions}>
              {venue.mapsUrl && (
                <a
                  href={venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryBtn}
                >
                  <svg className={styles.btnIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"></path>
                    <circle cx="12" cy="9" r="2.5"></circle>
                  </svg>
                  GET DIRECTIONS
                </a>
              )}

              <button
                onClick={handleCopyAddress}
                className={styles.secondaryBtn}
                type="button"
              >
                <svg className={styles.btnIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
                COPY ADDRESS
              </button>
            </div>
          </div>
        </div>
      </div>

      {showToast && (
        <div className="toast-container" role="status" aria-live="polite">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B89B5E" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          Address copied
        </div>
      )}
    </section>
  );
};
