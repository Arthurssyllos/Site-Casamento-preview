import { useEffect, useState } from 'react';
import { HERO_PHOTO, WEDDING_DATE_ISO, WEDDING_DATE_LABEL } from '../data/wedding';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateTimeLeft(): TimeLeft {
  const diff = new Date(WEDDING_DATE_ISO).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

interface HeroSectionProps {
  onOpenPhoto: () => void;
}

export function HeroSection({ onOpenPhoto }: HeroSectionProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Dias', value: String(timeLeft.days) },
    { label: 'Horas', value: pad(timeLeft.hours) },
    { label: 'Min', value: pad(timeLeft.minutes) },
    { label: 'Seg', value: pad(timeLeft.seconds) },
  ];

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b-[8px] border-[#EAE4D7] bg-gradient-to-br from-[#373A2B] via-[#2F3526] to-[#262B1F]"
    >
      {/* Seamless warm ambient glow echoing the forest sunlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_68%_22%,rgba(223,193,134,0.22),transparent_58%)]"
      />

      {/* Desktop right-side portrait fading seamlessly into the warm olive canvas */}
      <div className="hero-photo-fade pointer-events-none absolute inset-y-0 right-0 hidden w-[64%] overflow-hidden md:block lg:w-[60%]">
        <img
          src={HERO_PHOTO.src}
          alt={HERO_PHOTO.alt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[50%_18%]"
        />
      </div>

      {/* Subtle left contrast vignette ensuring crisp ivory legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#2A2E22]/75 via-[#2A2E22]/25 to-transparent md:block"
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col px-6 pb-0 pt-14 md:min-h-[590px] md:flex-row md:items-center md:px-10 md:py-20 lg:min-h-[680px]">
        <div className="flex max-w-lg flex-col items-center text-center md:items-start md:text-left">
          <h1 className="font-serif text-[clamp(2.8rem,5.5vw,4.75rem)] font-normal uppercase leading-[0.98] tracking-[0.06em] text-[#FDFBF7]">
            <span className="flex flex-wrap items-baseline justify-center gap-x-3 md:justify-start">
              <span>Caroliny</span>
              <span className="font-script text-[1.1em] font-normal lowercase tracking-normal text-[#DFC186]">
                &amp;
              </span>
            </span>
            <span className="mt-1 block">João Pedro</span>
          </h1>

          {/* Olive botanical swallowtail ribbon */}
          <div className="ribbon-tail mt-5 inline-flex items-center border-l border-[#DFC186]/50 bg-[#4A5A42] py-2 pl-6 pr-9 shadow-sm">
            <span className="font-script text-[28px] leading-none text-[#FDFBF7] sm:text-[32px]">
              Vão se casar!
            </span>
          </div>

          {/* Harmonized warm dark-olive & champagne countdown tiles */}
          {!timeLeft.isPast && (
            <div className="mt-9 flex flex-col items-center md:items-start">
              <div className="flex items-start gap-2.5 sm:gap-3">
                {units.map((unit) => (
                  <div key={unit.label} className="flex w-[62px] flex-col items-center sm:w-[68px]">
                    <div className="flex h-[58px] w-full items-center justify-center rounded-sm border border-[#DFC186]/35 bg-[#2A3324]/75 backdrop-blur-sm sm:h-[64px]">
                      <span className="font-serif text-[32px] font-medium leading-none text-[#FDFBF7] tabular-nums sm:text-[36px]">
                        {unit.value}
                      </span>
                    </div>
                    <div className="mt-1 w-full bg-[#3E4B37]/85 py-1 text-center text-[10px] font-medium uppercase tracking-[0.12em] text-[#E9DFCA]">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-4 flex flex-wrap items-baseline justify-center gap-2 md:justify-start">
                <span className="font-script text-[28px] leading-none text-[#DFC186] sm:text-[32px]">
                  Até o grande dia!
                </span>
                <span className="text-xs tracking-[0.12em] text-[#E9E3D5]">
                  · {WEDDING_DATE_LABEL}
                </span>
              </p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenPhoto}
          aria-label={`Ampliar foto: ${HERO_PHOTO.alt}`}
          className="hidden h-[500px] flex-1 cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FDFBF7] md:block"
        />

        <button
          type="button"
          onClick={onOpenPhoto}
          aria-label={`Ampliar foto: ${HERO_PHOTO.alt}`}
          className="mt-10 block w-full overflow-hidden rounded-t-sm md:hidden"
        >
          <img
            src={HERO_PHOTO.src}
            alt={HERO_PHOTO.alt}
            referrerPolicy="no-referrer"
            className="aspect-[4/4.2] w-full object-cover object-[50%_18%]"
          />
        </button>
      </div>
    </section>
  );
}
