import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#inicio', label: 'Início', active: true },
  { href: '#fotos', label: 'O Casal' },
  { href: '#local', label: 'Villa Limia' },
  { href: '#presentes', label: 'Presentes' },
  { href: '#recados', label: 'Recados' },
  { href: '#confirmar', label: 'Confirmar' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8E2D6] bg-[#FCFAF7]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-12 max-w-6xl items-center justify-center px-6">
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-8 text-[11px] font-medium tracking-[0.12em] md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#3E4F38] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3E4F38] ${
                link.active ? 'text-[#8E6E36]' : 'text-[#5C5F54]'
              }`}
            >
              {link.label.toUpperCase()}
            </a>
          ))}
        </nav>

        <div className="flex w-full items-center justify-between md:hidden">
          <a href="#inicio" className="font-script text-[26px] leading-none text-[#3E4F38]">
            Caroliny &amp; João Pedro
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center text-[#2A2D25]"
          >
            {menuOpen ? <X className="h-5 w-5 stroke-[1.5]" /> : <Menu className="h-5 w-5 stroke-[1.5]" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Navegação móvel"
          className="border-t border-[#E8E2D6] bg-[#FCFAF7] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-[44px] items-center border-b border-[#EFECE4] text-xs font-medium tracking-[0.1em] last:border-b-0 ${
                  link.active ? 'text-[#8E6E36]' : 'text-[#4A4E43]'
                }`}
              >
                {link.label.toUpperCase()}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
