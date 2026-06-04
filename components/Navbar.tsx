"use client";
import { useState, useEffect } from "react";

const links = [
  { label: "Über Uns", id: "about" },
  { label: "Speisekarte", id: "menu" },
  { label: "Kontakt", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0D0D0D]/95 backdrop-blur-sm border-b border-[#C9A84C]/20 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#top" className="font-serif text-2xl font-bold text-[#C9A84C] tracking-wide">
          Troja Grill
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-xs tracking-[0.2em] uppercase font-medium text-[#F0EDE8]/60 hover:text-[#C9A84C] transition-colors duration-200"
            >
              {label}
            </a>
          ))}
          <a
            href="tel:+4961726804191"
            className="px-5 py-2 border border-[#C9A84C] text-[#C9A84C] text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#C9A84C] hover:text-[#0D0D0D] transition-all duration-200"
          >
            Anrufen
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-[#C9A84C] p-1"
          aria-label="Menü öffnen"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#0D0D0D]/98 border-t border-[#C9A84C]/10 px-6 py-6 flex flex-col gap-5">
          {links.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="text-xs tracking-[0.2em] uppercase font-medium text-[#F0EDE8]/60 hover:text-[#C9A84C] transition-colors"
            >
              {label}
            </a>
          ))}
          <a
            href="tel:+4961726804191"
            className="mt-2 text-center px-5 py-3 border border-[#C9A84C] text-[#C9A84C] text-xs tracking-[0.2em] uppercase font-medium"
          >
            +49 6172 6804191
          </a>
        </div>
      )}
    </nav>
  );
}
