import React from 'react';
import { invitation } from '@/config/invitation';
import styles from './ClosingSection.module.css';

export const ClosingSection: React.FC = () => {
  const { hosts } = invitation;

  return (
    <section className={`section-padding ${styles.closingSection}`}>
      <div className="max-width-container">
        <div className={styles.container}>
          <h2 className={styles.title}>
            COME CELEBRATE<br />WITH US
          </h2>

          <div className="animated-divider" />

          <div className={styles.poeticText}>
            <p>A new home.</p>
            <p>A new chapter.</p>
            <p>A thousand memories waiting to be made.</p>
          </div>

          <p className={styles.welcomeText}>
            We look forward to welcoming you.
          </p>

          <div className={styles.signatureBox}>
            <span className={styles.withLove}>With love,</span>
            <span className={styles.hostNames}>{hosts.join(' & ')}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
