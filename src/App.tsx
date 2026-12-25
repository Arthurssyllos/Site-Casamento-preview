import { useState } from 'react';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { GiftsSection } from './components/GiftsSection';
import { GuestbookSection } from './components/GuestbookSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { Lightbox } from './components/Lightbox';
import { RsvpSection } from './components/RsvpSection';
import { VenueSection } from './components/VenueSection';
import { ALL_PHOTOS, COUPLE_GALLERY } from './data/wedding';

const HERO_OFFSET = 0;
const COUPLE_OFFSET = 1;
const VENUE_OFFSET = 1 + COUPLE_GALLERY.length;

export default function App() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#FCFAF7] text-[#2A2D25]">
      <Header />
      <main>
        <HeroSection onOpenPhoto={() => setLightboxIndex(HERO_OFFSET)} />
        <GallerySection onSelectPhoto={(index) => setLightboxIndex(COUPLE_OFFSET + index)} />
        <VenueSection onSelectPhoto={(index) => setLightboxIndex(VENUE_OFFSET + index)} />
        <GiftsSection />
        <GuestbookSection />
        <RsvpSection />
      </main>
      <Footer />

      <Lightbox
        photos={ALL_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </div>
  );
}
