import { useState, useRef, useEffect } from 'react';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CoupleSection } from './components/CoupleSection';
import { CountdownSection } from './components/CountdownSection';
import { EventsSection } from './components/EventsSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { PetalsAnimation } from './components/PetalsAnimation';

export function App() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [petalsEnabled, setPetalsEnabled] = useState(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Attempt autoplay on mount (modern browsers allow or queue it on first gesture)
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.75;
      audioRef.current
        .play()
        .then(() => {
          setIsMusicPlaying(true);
        })
        .catch(() => {
          // Autoplay was prevented by browser policy;
          // User click on the envelope or page will trigger playback seamlessly.
        });
    }
  }, []);

  const handleStartAudio = () => {
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => {
          setIsMusicPlaying(true);
        })
        .catch((err) => {
          console.warn('Audio playback error:', err);
        });
    }
  };

  const handleOpenEnvelope = () => {
    setEnvelopeOpened(true);
    handleStartAudio();
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isMusicPlaying) {
      audioRef.current.pause();
      setIsMusicPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsMusicPlaying(true);
        })
        .catch((err) => console.warn('Audio playback error:', err));
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF4E5] text-[#641526] font-['Poppins',sans-serif] relative selection:bg-[#C99A54]/30 selection:text-[#4B0918]">
      {/* Background Wedding Song Audio */}
      <audio
        ref={audioRef}
        src="/wedding-song.mp3"
        loop
        preload="auto"
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
      />

      {/* 1. Interactive Royal Envelope Intro (Mail-like opening screen) */}
      <EnvelopeIntro
        isOpen={envelopeOpened}
        onOpen={handleOpenEnvelope}
        onStartAudio={handleStartAudio}
      />

      {/* Falling Rose Petals Background Animation */}
      <PetalsAnimation enabled={petalsEnabled} />

      {/* Fixed Header Navbar */}
      <Navbar
        petalsEnabled={petalsEnabled}
        setPetalsEnabled={setPetalsEnabled}
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={toggleMusic}
      />

      {/* Main Content Sections */}
      <main className="relative z-20">
        {/* Hero Section */}
        <Hero />

        {/* The Couple Section (Clean without paternal/maternal/parents names) */}
        <CoupleSection />

        {/* Live Countdown Section */}
        <CountdownSection />

        {/* Nikah Ceremony & Venue (with direct Maps & Calendar) */}
        <EventsSection />
      </main>

      {/* Footer (Family Blessings, Syed Burhan Contacts & zikzikstudio Credit) */}
      <Footer />

      {/* Floating Action Buttons (WhatsApp Share, Copy Link, Scroll Top) */}
      <FloatingActions />
    </div>
  );
}

export default App;
