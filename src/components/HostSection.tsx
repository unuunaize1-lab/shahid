import React from 'react';
import { invitation } from '@/config/invitation';
import styles from './HostSection.module.css';

export const HostSection: React.FC = () => {
  const { hosts, hostSubtitle } = invitation;

  return (
    <section id="hosts" className={`section-padding ${styles.hostSection}`}>
      <div className="max-width-container">
        <div className={styles.container}>
          <div className={styles.subtitle}>WITH LOVE, WE INVITE YOU</div>

          <h2 className={styles.hostNames}>
            {hosts.map((host, index) => (
              <React.Fragment key={index}>
                <span className={styles.name}>{host}</span>
                {index < hosts.length - 1 && (
                  <span className={styles.ampersand}>&</span>
                )}
              </React.Fragment>
            ))}
          </h2>

          {hostSubtitle && (
            <p className={styles.hostSubtitle}>{hostSubtitle}</p>
          )}

          <div className="animated-divider" />
        </div>
      </div>
    </section>
  );
};
