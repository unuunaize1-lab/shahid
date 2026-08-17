import React, { useState, useEffect, useMemo } from 'react';
import { invitation } from '@/config/invitation';
import styles from './Countdown.module.css';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

export const Countdown: React.FC = () => {
  const targetIsoDate = useMemo(() => invitation.event.isoDateTime, []);

  const calculateTimeLeft = (): TimeLeft => {
    const difference = +new Date(targetIsoDate) - +new Date();
    
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isPast: false,
    };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetIsoDate]);

  if (!mounted) return null;

  return (
    <section className={`section-padding ${styles.countdownSection}`}>
      <div className="max-width-container">
        <div className={styles.container}>
          <div className={styles.subtitle}>COUNTDOWN TO THE CELEBRATION</div>
          <h2 className={styles.title}>THE MOMENT IS APPROACHING</h2>
          <div className="animated-divider" />

          {timeLeft.isPast ? (
            <div className={styles.eventStarted}>
              <h3 className={styles.todayTitle}>TODAY IS THE DAY</h3>
              <p className={styles.todaySubtitle}>We welcome you to our new home with open arms.</p>
            </div>
          ) : (
            <div className={styles.timerGrid}>
              <div className={styles.timeBox}>
                <span className={styles.number}>
                  {String(timeLeft.days).padStart(2, '0')}
                </span>
                <span className={styles.label}>DAYS</span>
              </div>
              <div className={styles.colon}>:</div>
              <div className={styles.timeBox}>
                <span className={styles.number}>
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className={styles.label}>HOURS</span>
              </div>
              <div className={styles.colon}>:</div>
              <div className={styles.timeBox}>
                <span className={styles.number}>
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className={styles.label}>MINUTES</span>
              </div>
              <div className={styles.colon}>:</div>
              <div className={styles.timeBox}>
                <span className={styles.number}>
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
                <span className={styles.label}>SECONDS</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
