import React, { useState } from 'react';
import styles from './OpeningScreen.module.css';

interface OpeningScreenProps {
  onOpen: () => void;
  isOpen: boolean;
}

export const OpeningScreen: React.FC<OpeningScreenProps> = ({ onOpen, isOpen }) => {
  const [isClosing, setIsClosing] = useState(false);

  const handleClick = () => {
    setIsClosing(true);
    setTimeout(() => {
      onOpen();
    }, 800);
  };

  if (isOpen && !isClosing) return null;

  return (
    <div className={`${styles.overlay} ${isClosing ? styles.fadeOut : ''}`}>
      <div className={styles.ambientBg} />
      <div className={styles.content}>
        <div className={styles.subtitle}>TO CELEBRATE A NEW BEGINNING</div>
        <h1 className={styles.title}>YOU ARE WARMLY INVITED</h1>
        <div className={styles.lineDivider} />
        <button 
          className={styles.openButton} 
          onClick={handleClick}
          aria-label="Open Invitation"
        >
          <span className={styles.btnText}>OPEN INVITATION</span>
          <span className={styles.btnSubtext}>Click to view details</span>
        </button>
      </div>
    </div>
  );
};
