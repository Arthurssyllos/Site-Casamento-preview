import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { WeddingPhoto } from '../data/wedding';

interface LightboxProps {
  photos: WeddingPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function Lightbox({ photos, activeIndex, onClose, onNavigate }: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, onClose, onNavigate, photos.length]);

  if (activeIndex === null) return null;

  const current = photos[activeIndex];
  const handlePrev = () => onNavigate((activeIndex - 1 + photos.length) % photos.length);
  const handleNext = () => onNavigate((activeIndex + 1) % photos.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.caption}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#151814]/95 px-4 py-5 text-[#F8F6F1] sm:px-8 sm:py-7"
      onClick={onClose}
    >
      <div
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-xs tracking-[0.12em] text-[#D7D2C6] tabular-nums">
          {current.figure} · {activeIndex + 1} / {photos.length}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar visualização"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F8F6F1]/25 text-[#F8F6F1] transition-colors duration-200 hover:bg-[#F8F6F1]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F6F1]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative mx-auto my-auto flex w-full max-w-5xl items-center justify-center gap-3 sm:gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Foto anterior"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F8F6F1]/25 text-[#F8F6F1] transition-colors duration-200 hover:bg-[#F8F6F1]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F6F1]"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <figure className="flex max-h-[76vh] flex-1 flex-col items-center">
          <img
            src={current.src}
            alt={current.alt}
            referrerPolicy="no-referrer"
            className="max-h-[70vh] w-auto max-w-full object-contain"
          />
          <figcaption className="mt-4 text-center font-serif text-base italic text-[#EAE6DC] sm:text-lg">
            {current.caption}
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Próxima foto"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#F8F6F1]/25 text-[#F8F6F1] transition-colors duration-200 hover:bg-[#F8F6F1]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8F6F1]"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="h-6" aria-hidden="true" />
    </div>
  );
}
