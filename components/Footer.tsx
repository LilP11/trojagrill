export default function Footer() {
  return (
    <footer className="border-t border-[#C9A84C]/10 bg-[#0D0D0D] py-8">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-serif text-xl font-bold text-[#C9A84C]">Troja Grill</span>

        <p className="text-[#F0EDE8]/25 text-xs text-center tracking-wide">
          © 2026 Troja Grill am Rathaus · Louisenstraße 115, 61348 Bad Homburg
        </p>

        <div className="flex gap-6">
          <a
            href="#about"
            className="text-[10px] tracking-[0.2em] uppercase text-[#F0EDE8]/35 hover:text-[#C9A84C] transition-colors"
          >
            Über Uns
          </a>
          <a
            href="#menu"
            className="text-[10px] tracking-[0.2em] uppercase text-[#F0EDE8]/35 hover:text-[#C9A84C] transition-colors"
          >
            Speisekarte
          </a>
          <a
            href="#contact"
            className="text-[10px] tracking-[0.2em] uppercase text-[#F0EDE8]/35 hover:text-[#C9A84C] transition-colors"
          >
            Kontakt
          </a>
        </div>
      </div>
    </footer>
  );
}
