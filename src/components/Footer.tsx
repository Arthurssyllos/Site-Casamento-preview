import { VENUE, WEDDING_DATE_LABEL } from '../data/wedding';

export function Footer() {
  return (
    <footer className="border-t border-[#E6DFD2] bg-[#FCFAF7] px-6 py-10 text-center">
      <p className="font-script text-[30px] leading-none text-[#3E4F38]">
        Caroliny &amp; João Pedro
      </p>
      <p className="mt-2 text-xs text-[#66695D]">
        {WEDDING_DATE_LABEL} · {VENUE.name}
      </p>
    </footer>
  );
}
