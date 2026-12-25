import { useState } from 'react';
import type { KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { COUPLE_GALLERY } from '../data/wedding';
import { PhotoFrame } from './PhotoFrame';

interface GallerySectionProps {
  onSelectPhoto: (indexOffset: number) => void;
}

export function GallerySection({ onSelectPhoto }: GallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState(1);
  const total = COUPLE_GALLERY.length;

  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const handlePrev = () => setActiveIndex((current) => (current - 1 + total) % total);
  const handleNext = () => setActiveIndex((current) => (current + 1) % total);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      id="fotos"
      className="mx-auto max-w-6xl overflow-x-clip px-4 py-20 sm:px-6 lg:px-10 lg:py-24"
    >
      <div className="mb-12 text-center">
        <p className="font-script text-[32px] leading-none text-[#8E6E36]">Nossa história</p>
        <h2 className="mt-1 font-serif text-3xl font-normal uppercase tracking-[0.08em] text-[#2A2D25] sm:text-4xl">
          O Casal
        </h2>
        <p className="mx-auto mt-7 max-w-2xl border-y border-[#E6DFD2] py-7 font-serif text-lg leading-[1.8] text-[#43463B] sm:text-[19px]">
          Tudo começou na Fábrica, quando os olhares de Caroliny e João Pedro se cruzaram. O que
          Caroliny não imaginava era que João Pedro já orava por ela, pedindo a Deus que um dia
          fosse sua esposa, pois, em seu coração, ele já tinha certeza. Ela, por outro lado, ainda
          não dava tanta importância. Mas, entre conversas, trocas de olhares e boas risadas, um
          sentimento especial começou a nascer. Até que João Pedro resolveu conquistar também o
          sogro, com uma brincadeira que arrancou de Caroliny muitas risadas e aquele sorriso tímido
          de vergonha. Aos poucos, o amor foi crescendo, tornando-se cada vez mais forte e bonito. E
          agora, com o noivado, os dois se preparam para viver uma nova fase: a realização de um
          sonho construído com amor, fé e a certeza de que Deus esteve presente em cada detalhe dessa
          história.
        </p>
      </div>

      <div
        role="region"
        aria-roledescription="carrossel"
        aria-label="Fotos do casal"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="relative flex items-center justify-center gap-3 focus-visible:outline-none sm:gap-5 lg:gap-6"
      >
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Foto anterior"
          className="z-20 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D8D0C1] bg-[#FCFAF7] text-[#3E4F38] shadow-sm transition-colors duration-200 hover:border-[#3E4F38] hover:bg-[#3E4F38] hover:text-[#FDFBF7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E4F38] sm:h-12 sm:w-12"
        >
          <ChevronLeft className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
        </button>

        {/* Centered spotlight carousel stage */}
        <div className="relative h-[370px] w-full max-w-[900px] sm:h-[400px] lg:h-[440px]">
          {COUPLE_GALLERY.map((photo, index) => {
            const isCenter = index === activeIndex;
            const isPrev = index === prevIndex;
            const isNext = index === nextIndex;

            let positionClasses =
              'pointer-events-none left-1/2 -translate-x-1/2 scale-75 opacity-0 z-0';
            if (isCenter) {
              positionClasses =
                'left-1/2 -translate-x-1/2 scale-100 opacity-100 z-10 shadow-[0_20px_44px_-18px_rgba(42,45,37,0.4)] ring-1 ring-[#DFC186]/70';
            } else if (isPrev) {
              positionClasses =
                'left-1/2 -translate-x-[calc(50%+190px)] scale-[0.76] opacity-50 z-0 hidden md:block hover:opacity-80 lg:-translate-x-[calc(50%+235px)] lg:scale-[0.8] xl:-translate-x-[calc(50%+275px)]';
            } else if (isNext) {
              positionClasses =
                'left-1/2 -translate-x-[calc(50%-190px)] scale-[0.76] opacity-50 z-0 hidden md:block hover:opacity-80 lg:-translate-x-[calc(50%-235px)] lg:scale-[0.8] xl:-translate-x-[calc(50%-275px)]';
            }

            return (
              <div
                key={photo.id}
                aria-hidden={!isCenter}
                className={`absolute top-1/2 w-[260px] -translate-y-1/2 transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:w-[275px] lg:w-[300px] ${positionClasses}`}
              >
                <PhotoFrame
                  src={photo.src}
                  alt={photo.alt}
                  objectPosition={photo.objectPosition}
                  onClick={() => (isCenter ? onSelectPhoto(index) : setActiveIndex(index))}
                  className={`aspect-[3/4] w-full rounded-sm bg-[#F4F0E8] ${
                    isCenter ? 'cursor-zoom-in' : 'cursor-pointer'
                  }`}
                  imgClassName={isCenter ? 'group-hover:scale-[1.02]' : ''}
                />
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Próxima foto"
          className="z-20 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D8D0C1] bg-[#FCFAF7] text-[#3E4F38] shadow-sm transition-colors duration-200 hover:border-[#3E4F38] hover:bg-[#3E4F38] hover:text-[#FDFBF7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E4F38] sm:h-12 sm:w-12"
        >
          <ChevronRight className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-8 flex items-center justify-center gap-2.5">
        {COUPLE_GALLERY.map((photo, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Destacar foto ${index + 1}`}
              aria-current={isActive ? 'true' : undefined}
              className={`h-2 rounded-full transition-[width,background-color] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E4F38] ${
                isActive ? 'w-6 bg-[#3E4F38]' : 'w-2 bg-[#D6CEBF] hover:bg-[#A69C89]'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
