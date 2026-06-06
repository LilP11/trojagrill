export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-stone-950 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 text-center sm:flex-row sm:px-8 sm:text-left">
        <a href="#top" className="font-serif text-2xl font-black text-amber-300">
          Troja Grill
        </a>
        <p className="text-xs text-stone-500">
          © 2026 Troja Grill am Rathaus · Louisenstraße 115, 61348 Bad Homburg
        </p>
        <div className="flex gap-5 text-xs font-bold uppercase tracking-[0.14em] text-stone-400">
          <a href="#about" className="transition hover:text-amber-200">
            Über uns
          </a>
          <a href="#menu" className="transition hover:text-amber-200">
            Menü
          </a>
          <a href="#contact" className="transition hover:text-amber-200">
            Kontakt
          </a>
        </div>
      </div>
    </footer>
  );
}
