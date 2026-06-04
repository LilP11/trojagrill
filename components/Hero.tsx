export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 65%, #2a1800 0%, #161006 40%, #0D0D0D 75%)",
      }}
    >
      {/* Vertical accent lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-28 bg-gradient-to-b from-transparent to-[#C9A84C]/30" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-28 bg-gradient-to-t from-transparent to-[#C9A84C]/30" />
        {/* Subtle corner accents */}
        <div className="absolute top-20 left-12 w-10 h-px bg-[#C9A84C]/20" />
        <div className="absolute top-20 left-12 w-px h-10 bg-[#C9A84C]/20" />
        <div className="absolute top-20 right-12 w-10 h-px bg-[#C9A84C]/20" />
        <div className="absolute top-20 right-12 w-px h-10 bg-[#C9A84C]/20" />
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 pt-20">
        {/* Location tag */}
        <p className="text-[10px] tracking-[0.5em] uppercase text-[#C9A84C]/70 mb-8">
          Bad Homburg · Louisenstraße 115
        </p>

        {/* Ornamental divider */}
        <div className="flex items-center justify-center gap-5 mb-10">
          <div className="h-px w-24 bg-gradient-to-r from-transparent to-[#C9A84C]/60" />
          <svg className="w-3 h-3 text-[#C9A84C]" viewBox="0 0 12 12" fill="currentColor">
            <path d="M6 0l1.5 4.5H12L8.25 7.5 9.75 12 6 9 2.25 12 3.75 7.5 0 4.5h4.5z" />
          </svg>
          <div className="h-px w-24 bg-gradient-to-l from-transparent to-[#C9A84C]/60" />
        </div>

        {/* Main title */}
        <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl font-bold text-[#F0EDE8] leading-none tracking-tight mb-1">
          Troja Grill
        </h1>
        <p className="font-serif text-2xl sm:text-3xl font-normal italic text-[#C9A84C] mb-10">
          am Rathaus
        </p>

        {/* Ornamental divider */}
        <div className="flex items-center justify-center gap-5 mb-10">
          <div className="h-px w-24 bg-gradient-to-r from-transparent to-[#C9A84C]/60" />
          <svg className="w-3 h-3 text-[#C9A84C]" viewBox="0 0 12 12" fill="currentColor">
            <path d="M6 0l1.5 4.5H12L8.25 7.5 9.75 12 6 9 2.25 12 3.75 7.5 0 4.5h4.5z" />
          </svg>
          <div className="h-px w-24 bg-gradient-to-l from-transparent to-[#C9A84C]/60" />
        </div>

        {/* Tagline */}
        <p className="text-base sm:text-lg text-[#F0EDE8]/50 tracking-wide mb-12 max-w-lg mx-auto leading-relaxed">
          Authentische türkische Grillspezialitäten —{" "}
          <span className="text-[#C9A84C]/90">täglich frisch zubereitet</span>
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#menu"
            className="px-9 py-3.5 bg-[#C9A84C] text-[#0D0D0D] font-semibold tracking-[0.2em] uppercase text-xs hover:bg-[#E0BC6A] transition-colors duration-200"
          >
            Speisekarte
          </a>
          <a
            href="#contact"
            className="px-9 py-3.5 border border-[#C9A84C]/50 text-[#F0EDE8]/70 tracking-[0.2em] uppercase text-xs hover:border-[#C9A84C] hover:text-[#C9A84C] transition-colors duration-200"
          >
            Kontakt &amp; Anfahrt
          </a>
        </div>

        {/* Google rating */}
        <div className="mt-16 flex items-center justify-center gap-2.5 text-[#F0EDE8]/30 text-xs tracking-wide">
          <span className="text-[#C9A84C]/80 text-sm">★★★★★</span>
          <span>4,5 / 5 · 758 Google-Bewertungen</span>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#C9A84C]/40">
        <span className="text-[9px] tracking-[0.4em] uppercase">Scroll</span>
        <svg
          className="w-4 h-4 animate-bounce"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
