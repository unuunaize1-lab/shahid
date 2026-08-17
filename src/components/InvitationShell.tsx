'use client';

import React, { useState } from 'react';
import { OpeningScreen } from './OpeningScreen';
import { HeroSection } from './HeroSection';
import { HostSection } from './HostSection';
import { InvitationMessage } from './InvitationMessage';
import { EventDetails } from './EventDetails';
import { Countdown } from './Countdown';
import { VenueSection } from './VenueSection';
import { RSVPSection } from './RSVPSection';
import { GallerySection } from './GallerySection';
import { MusicController } from './MusicController';
import { FloatingNavigation } from './FloatingNavigation';
import { ClosingSection } from './ClosingSection';
import { Footer } from './Footer';

export const InvitationShell: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [startAudio, setStartAudio] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setStartAudio(true);
    // Smooth scroll down to hero
    const heroEl = document.getElementById('hero');
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main style={{ position: 'relative', minHeight: '100vh' }}>
      <OpeningScreen onOpen={handleOpenInvitation} isOpen={isOpen} />
      
      <FloatingNavigation />
      <HeroSection />
      <HostSection />
      <InvitationMessage />
      <EventDetails />
      <Countdown />
      <VenueSection />
      <RSVPSection />
      <GallerySection />
      <ClosingSection />
      <Footer />

      <MusicController shouldStartAudio={startAudio} />
    </main>
  );
};
