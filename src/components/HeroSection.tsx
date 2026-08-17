import React from 'react';
import Image from 'next/image';
import { invitation } from '@/config/invitation';
import styles from './HeroSection.module.css';

export const HeroSection: React.FC = () => {
  return (
    <section id="hero" className={styles.heroSection}>
      <div className={styles.heroBgContainer}>
        <Image
          src="/images/hero-bg.png"
          alt="HiLITE City Skyline & Residence Sanctuary"
          fill
          priority
          className={styles.heroImage}
          sizes="100vw"
        />
        <div className={styles.overlayGradient} />
      </div>

      <div className={styles.heroContent}>
        {invitation.blessing && (
          <div className={styles.blessingTag}>
            <span>{invitation.blessing}</span>
          </div>
        )}

        <div className={styles.badge}>
          <span className={styles.badgeLine} />
          <span className={styles.badgeText}>{invitation.event.title}</span>
          <span className={styles.badgeLine} />
        </div>

        <h1 className={styles.heroTitle}>
          A NEW<br />BEGINNING
        </h1>

        <p className={styles.supportingText}>
          &ldquo;By the grace & blessings of Almighty God, {invitation.hosts.join(' & ')} invite you to celebrate the beginning of a beautiful new chapter with us in our new home.&rdquo;
        </p>

        <div className={styles.scrollIndicator}>
          <span className={styles.scrollText}>SCROLL TO EXPLORE</span>
          <div className={styles.scrollLine} />
        </div>
      </div>
    </section>
  );
};
