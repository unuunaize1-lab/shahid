import React from 'react';
import { invitation } from '@/config/invitation';
import styles from './Footer.module.css';

export const Footer: React.FC = () => {
  const { venue } = invitation;

  return (
    <footer className={styles.footer}>
      <div className="max-width-container">
        <div className={styles.content}>
          <div className={styles.venueTag}>
            {venue.name} · {venue.tower} · {venue.apartment} · {venue.city}
          </div>
          <div className={styles.copyright}>
            © {new Date().getFullYear()} House Warming Ceremony Digital Invitation
          </div>
        </div>
      </div>
    </footer>
  );
};
