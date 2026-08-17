import React, { useState, useEffect } from 'react';
import styles from './FloatingNavigation.module.css';

export const FloatingNavigation: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      const sections = ['hero', 'details', 'venue', 'rsvp'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 250 && rect.bottom >= 150) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (!isVisible) return null;

  return (
    <nav className={styles.navContainer} aria-label="Invitation Quick Navigation">
      <div className={styles.navPill}>
        <button
          onClick={() => scrollToSection('hero')}
          className={`${styles.navItem} ${activeSection === 'hero' ? styles.active : ''}`}
          type="button"
        >
          INVITE
        </button>
        <span className={styles.dot}>·</span>
        <button
          onClick={() => scrollToSection('details')}
          className={`${styles.navItem} ${activeSection === 'details' ? styles.active : ''}`}
          type="button"
        >
          DETAILS
        </button>
        <span className={styles.dot}>·</span>
        <button
          onClick={() => scrollToSection('venue')}
          className={`${styles.navItem} ${activeSection === 'venue' ? styles.active : ''}`}
          type="button"
        >
          VENUE
        </button>
        <span className={styles.dot}>·</span>
        <button
          onClick={() => scrollToSection('rsvp')}
          className={`${styles.navItem} ${activeSection === 'rsvp' ? styles.active : ''}`}
          type="button"
        >
          RSVP
        </button>
      </div>
    </nav>
  );
};
