"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Über Uns", id: "about" },
  { label: "Speisekarte", id: "menu" },
  { label: "Kontakt", id: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-stone-950/95 py-3 shadow-2xl shadow-black/20 backdrop-blur-md"
          : "bg-gradient-to-b from-black/60 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-3" aria-label="Troja Grill Startseite">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-amber-300/50 bg-amber-300 text-sm font-black text-stone-950 shadow-lg shadow-amber-950/30">
            TG
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-xl font-bold tracking-wide text-white">
              Troja Grill
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.28em] text-amber-200/75">
              am Rathaus
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-200/70 transition-colors hover:text-amber-200"
            >
              {label}
            </a>
          ))}
          <a
            href="tel:+4961726804191"
            className="rounded-full bg-amber-300 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-stone-950 transition hover:bg-amber-200"
          >
            Anrufen
          </a>
        </div>

        <button
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-amber-200 md:hidden"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
        >
          <span className="sr-only">{open ? "Menü schließen" : "Menü öffnen"}</span>
          <span className="relative h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-2 h-0.5 w-5 bg-current transition ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-4 h-0.5 w-5 bg-current transition ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {open && (
        <div className="mx-5 mt-4 rounded-2xl border border-white/10 bg-stone-900 p-4 shadow-2xl md:hidden">
          <div className="flex flex-col gap-2">
            {links.map(({ label, id }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-stone-200 transition hover:bg-white/5 hover:text-amber-200"
              >
                {label}
              </a>
            ))}
            <a
              href="tel:+4961726804191"
              className="mt-2 rounded-xl bg-amber-300 px-4 py-3 text-center text-sm font-bold uppercase tracking-[0.14em] text-stone-950"
            >
              +49 6172 6804191
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
