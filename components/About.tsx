const stats = [
  { value: "4,5 ★", label: "Google-Bewertung" },
  { value: "#1", label: "BBQ in Bad Homburg" },
  { value: "758+", label: "Bewertungen" },
  { value: "100%", label: "Kalbfleisch" },
];

export default function About() {
  return (
    <section id="about" className="py-28 bg-[#0f0f0f]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <p className="text-[10px] tracking-[0.5em] uppercase text-[#C9A84C] mb-4">
              Über uns
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#F0EDE8] mb-6 leading-tight">
              Tradition trifft
              <br />
              <span className="italic text-[#C9A84C]">Leidenschaft</span>
            </h2>

            <div className="space-y-4 text-[#F0EDE8]/55 leading-relaxed text-sm sm:text-base">
              <p>
                Im Herzen von Bad Homburg, direkt am Rathaus, liegt das Troja Grill —
                ein Ort, an dem echte türkische Grillkultur auf höchste Qualität trifft.
              </p>
              <p>
                Täglich frisches Fleisch, selbst gemachte Soßen und sorgfältig ausgewählte
                Zutaten sind die Basis unserer Küche. Ob klassischer Döner, knuspriger
                Lahmacun oder der beliebte Iskender Kebap — jedes Gericht trägt die
                Handschrift authentischer anatolischer Tradition.
              </p>
              <p>
                Unser freundliches Team begrüßt Sie täglich ab 11:00 Uhr und freut sich
                auf Ihren Besuch — egal ob zum schnellen Mittagessen oder für einen
                gemütlichen Abend mit der Familie.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <a
                href="#menu"
                className="px-7 py-3 bg-[#C9A84C] text-[#0D0D0D] font-semibold tracking-[0.2em] uppercase text-xs hover:bg-[#E0BC6A] transition-colors duration-200"
              >
                Speisekarte ansehen
              </a>
              <a
                href="tel:+4961726804191"
                className="text-xs tracking-[0.2em] uppercase text-[#C9A84C]/70 hover:text-[#C9A84C] transition-colors border-b border-[#C9A84C]/30 pb-0.5"
              >
                Anrufen →
              </a>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="border border-[#C9A84C]/15 p-8 text-center hover:border-[#C9A84C]/40 transition-colors duration-200 bg-[#0D0D0D]/60"
              >
                <div className="font-serif text-3xl sm:text-4xl font-bold text-[#C9A84C] mb-2">
                  {value}
                </div>
                <div className="text-[10px] tracking-[0.3em] uppercase text-[#F0EDE8]/35">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
