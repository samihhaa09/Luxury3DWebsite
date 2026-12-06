import { useState } from 'react';

const NAV_LINKS = [
  { href: '#architecture', label: 'Architecture' },
  { href: '#living', label: 'Living Salon' },
  { href: '#materiality', label: 'Materials' },
  { href: '#consultation', label: 'Atelier' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-8 pt-4 sm:pt-6 pointer-events-none">
      <nav className="max-w-7xl mx-auto glass-panel rounded-full px-5 sm:px-7 py-3 flex items-center justify-between pointer-events-auto">
        <a
          href="#hero"
          className="flex items-center gap-3 group focus:outline-none"
        >
          <span className="w-7 h-7 rounded-full bg-espresso flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
              <path
                d="M6 19V11.5C6 8.462 8.462 6 11.5 6H12.5C15.538 6 18 8.462 18 11.5V19"
                stroke="#F3B391"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="font-editorial text-lg sm:text-xl font-semibold tracking-wider text-espresso">
            TERRÁ ATELIER
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs uppercase tracking-[0.2em] text-walnut/85 hover:text-terracotta transition-colors duration-200 font-medium"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <a
            href="#consultation"
            className="inline-flex items-center gap-2 rounded-full bg-terracotta text-linen px-5 py-2 text-xs uppercase tracking-[0.18em] font-medium hover:bg-terracotta-deep transition-colors duration-200"
          >
            Inquire
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden w-9 h-9 rounded-full border border-terracotta/25 flex flex-col items-center justify-center gap-1.5 text-espresso"
        >
          <span
            className={`w-4 h-px bg-espresso transition-transform duration-200 ${
              menuOpen ? 'rotate-45 translate-y-[3.5px]' : ''
            }`}
          />
          <span
            className={`w-4 h-px bg-espresso transition-transform duration-200 ${
              menuOpen ? '-rotate-45 -translate-y-[3.5px]' : ''
            }`}
          />
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden mt-3 max-w-7xl mx-auto glass-panel rounded-3xl p-6 flex flex-col gap-4 pointer-events-auto">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm uppercase tracking-[0.18em] text-espresso hover:text-terracotta py-1"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#consultation"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex justify-center rounded-full bg-terracotta text-linen px-5 py-3 text-xs uppercase tracking-[0.18em] font-medium"
          >
            Book Private Consultation
          </a>
        </div>
      )}
    </header>
  );
}
