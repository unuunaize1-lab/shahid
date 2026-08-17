import React from 'react';
import styles from './InvitationMessage.module.css';

export const InvitationMessage: React.FC = () => {
  return (
    <section className={`section-padding ${styles.messageSection}`}>
      <div className="max-width-container">
        <div className={styles.content}>
          <div className={styles.quoteMark}>&ldquo;</div>
          <p className={styles.blessingLine}>
            With immense gratitude to Almighty God (Thank God)
          </p>
          <p className={styles.line1}>
            A home is more than walls and windows.
          </p>
          <p className={styles.line2}>
            It is where laughter lives, memories are made, and life begins again.
          </p>
          <div className={styles.lineDivider} />
          <p className={styles.line3}>
            We would be honoured to have you with us as Shahid & Family open the doors to our new home.
          </p>
        </div>
      </div>
    </section>
  );
};
