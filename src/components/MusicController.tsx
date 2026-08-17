'use client';

import React, { useState, useEffect, useRef } from 'react';
import { invitation } from '@/config/invitation';
import styles from './MusicController.module.css';

interface MusicControllerProps {
  shouldStartAudio?: boolean;
}

export const MusicController: React.FC<MusicControllerProps> = ({ shouldStartAudio }) => {
  const { music } = invitation;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const isWebAudioPlayingRef = useRef<boolean>(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [useWebAudioFallback, setUseWebAudioFallback] = useState(false);

  // Initialize Web Audio API Synth Engine for Ambient Soundtrack
  const startWebAudioSynth = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioContextClass();
      }

      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      isWebAudioPlayingRef.current = true;
      setIsPlaying(true);

      // Ambient Chord Frequencies (Warm Cmaj9 / Gmaj7 lush chords)
      const chordProgressions = [
        [130.81, 164.81, 196.00, 246.94, 293.66], // C3, E3, G3, B3, D4
        [146.83, 185.00, 220.00, 277.18, 329.63], // D3, F#3, A3, C#4, E4
        [123.47, 155.56, 185.00, 246.94, 293.66], // B2, D#3, F#3, B3, D4
        [110.00, 130.81, 164.81, 196.00, 246.94], // A2, C3, E3, G3, B3
      ];

      let chordIndex = 0;

      const playChord = () => {
        if (!isWebAudioPlayingRef.current || !audioCtxRef.current) return;
        const ctx = audioCtxRef.current;
        const notes = chordProgressions[chordIndex % chordProgressions.length];
        chordIndex++;

        notes.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const filter = ctx.createBiquadFilter();

          osc.type = i % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);

          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(450 + i * 50, ctx.currentTime);

          const baseVolume = isMuted ? 0 : 0.035 / (i + 1);
          gain.gain.setValueAtTime(0, ctx.currentTime);
          gain.gain.linearRampToValueAtTime(baseVolume, ctx.currentTime + 1.5);
          gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 4.8);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);

          osc.start(ctx.currentTime);
          osc.stop(ctx.currentTime + 5.0);
        });
      };

      playChord();
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = setInterval(playChord, 5200);

    } catch (err) {
      console.warn('Web Audio synthesis failed:', err);
    }
  };

  const stopWebAudioSynth = () => {
    isWebAudioPlayingRef.current = false;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'running') {
      audioCtxRef.current.suspend();
    }
    setIsPlaying(false);
  };

  // Trigger playback after user click OPEN INVITATION
  useEffect(() => {
    if (!music.enabled) return;

    if (shouldStartAudio && !isPlaying) {
      if (!music.url || useWebAudioFallback) {
        startWebAudioSynth();
      } else if (audioRef.current) {
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch((err) => {
            console.log('HTML5 Audio play failed, switching to ambient soundtrack synth engine:', err);
            setUseWebAudioFallback(true);
            startWebAudioSynth();
          });
      }
    }
  }, [shouldStartAudio, useWebAudioFallback]);

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  if (!music.enabled) return null;

  const togglePlay = () => {
    if (useWebAudioFallback || !music.url) {
      if (isPlaying) {
        stopWebAudioSynth();
      } else {
        startWebAudioSynth();
      }
      return;
    }

    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setUseWebAudioFallback(true);
          startWebAudioSynth();
        });
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  const handleAudioError = () => {
    console.warn('Audio URL failed to load. Switching seamlessly to ambient soundtrack synth engine.');
    setUseWebAudioFallback(true);
  };

  return (
    <div className={styles.floatingWidget}>
      {!useWebAudioFallback && music.url && (
        <audio
          ref={audioRef}
          src={music.url}
          loop
          preload="auto"
          onError={handleAudioError}
        />
      )}

      <div className={styles.widgetContent}>
        <div className={styles.musicLabel}>
          <span className={`${styles.equalizer} ${isPlaying ? styles.animating : ''}`}>
            <span />
            <span />
            <span />
          </span>
          <span className={styles.labelText}>MUSIC</span>
        </div>

        <div className={styles.controls}>
          <button
            onClick={togglePlay}
            className={styles.controlBtn}
            aria-label={isPlaying ? 'Pause Background Music' : 'Play Background Music'}
            type="button"
          >
            {isPlaying ? (
              <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" rx="1"></rect>
                <rect x="14" y="4" width="4" height="16" rx="1"></rect>
              </svg>
            ) : (
              <svg className={styles.icon} viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
            )}
          </button>

          <button
            onClick={toggleMute}
            className={styles.controlBtn}
            aria-label={isMuted ? 'Unmute Background Music' : 'Mute Background Music'}
            type="button"
          >
            {isMuted ? (
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="1" y1="1" x2="23" y2="23"></line>
                <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"></path>
                <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"></path>
              </svg>
            ) : (
              <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
