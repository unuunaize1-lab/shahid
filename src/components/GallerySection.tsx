import React from 'react';
import Image from 'next/image';
import { invitation } from '@/config/invitation';
import styles from './GallerySection.module.css';

export const GallerySection: React.FC = () => {
  const { gallery } = invitation;

  if (!gallery || gallery.length === 0) return null;

  return (
    <section id="gallery" className={`section-padding ${styles.gallerySection}`}>
      <div className="max-width-container">
        <div className={styles.header}>
          <span className={styles.badge}>ARCHITECTURE & INTERIORS</span>
          <h2 className={styles.title}>A GLIMPSE OF OUR JOURNEY</h2>
          <div className="animated-divider" />
        </div>

        {/* Asymmetric Editorial Magazine Grid */}
        <div className={styles.magazineGrid}>
          {gallery.map((item, index) => {
            const isFeatured = index === 0;
            return (
              <div
                key={item.id || index}
                className={`${styles.galleryCard} ${isFeatured ? styles.featuredCard : styles.secondaryCard}`}
              >
                <div className={styles.imageWrapper}>
                  <Image
                    src={item.url}
                    alt={item.alt || item.caption}
                    fill
                    className={styles.image}
                    sizes={isFeatured ? "(max-width: 768px) 100vw, 65vw" : "(max-width: 768px) 100vw, 35vw"}
                  />
                  <div className={styles.imageOverlay} />
                  <div className={styles.captionTag}>{item.caption}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
