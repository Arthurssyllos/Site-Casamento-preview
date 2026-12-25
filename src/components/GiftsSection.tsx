import { Gift } from 'lucide-react';
import { GIFT_LIST_CODE, GIFT_LIST_URL } from '../data/wedding';

export function GiftsSection() {
  return (
    <section id="presentes" className="mx-auto max-w-2xl px-6 py-20 text-center lg:px-10 lg:py-24">
      <p className="font-script text-[32px] leading-none text-[#8E6E36]">Com muito carinho</p>
      <h2 className="mt-1 font-serif text-3xl font-normal uppercase tracking-[0.06em] text-[#2A2D25] sm:text-4xl">
        Lista de Presentes
      </h2>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#66695D]">
        Sua presença é o nosso maior presente. Caso deseje nos presentear, nossa lista está
        disponível na Havan sob o código {GIFT_LIST_CODE}.
      </p>

      <div className="mt-8">
        <a
          href={GIFT_LIST_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-[#3E4F38] bg-transparent px-7 text-xs font-medium uppercase tracking-[0.1em] text-[#3E4F38] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#3E4F38] hover:text-[#FDFBF7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3E4F38]"
        >
          <Gift className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
          Acessar lista na Havan
        </a>
      </div>
    </section>
  );
}
