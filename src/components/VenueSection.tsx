import { MapPin } from 'lucide-react';
import { VENUE, VENUE_GALLERY, WEDDING_DATE_LABEL, WEDDING_WEEKDAY } from '../data/wedding';
import { PhotoFrame } from './PhotoFrame';

interface VenueSectionProps {
  onSelectPhoto: (indexOffset: number) => void;
}

export function VenueSection({ onSelectPhoto }: VenueSectionProps) {
  return (
    <section id="local" className="border-y border-[#E6DFD2] bg-[#F4F0E8]">
      <div className="mx-auto max-w-5xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-lg text-center">
          <p className="font-script text-[32px] leading-none text-[#8E6E36]">Onde vamos celebrar</p>
          <h2 className="mt-1 font-serif text-4xl font-normal uppercase tracking-[0.06em] text-[#2A2D25] sm:text-5xl">
            {VENUE.name}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#626559]">
            {VENUE.street} · {VENUE.neighborhood}
            <br />
            {VENUE.cityState} · {WEDDING_WEEKDAY}, {WEDDING_DATE_LABEL}
          </p>
          <div className="mt-6">
            <a
              href={VENUE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 border-b border-[#3E4F38] pb-0.5 text-xs font-medium uppercase tracking-[0.1em] text-[#3E4F38] transition-opacity duration-200 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3E4F38]"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Abrir no Google Maps
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:gap-8">
          {VENUE_GALLERY.map((photo, index) => (
            <PhotoFrame
              key={photo.id}
              src={photo.src}
              alt={photo.alt}
              objectPosition={photo.objectPosition}
              onClick={() => onSelectPhoto(index)}
              className="aspect-[16/10] w-full rounded-sm bg-[#E8E2D6]"
              imgClassName="group-hover:scale-[1.02]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
