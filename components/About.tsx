const highlights = [
  { value: "4,5", label: "Google-Bewertung" },
  { value: "758+", label: "Bewertungen" },
  { value: "11:00", label: "täglich geöffnet" },
  { value: "115", label: "Louisenstraße" },
];

export default function About() {
  return (
    <section id="about" className="bg-stone-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-300">
              Über uns
            </p>
            <h2 className="mt-5 max-w-3xl font-serif text-4xl font-black leading-tight text-white sm:text-6xl">
              Türkische Klassiker, frisch vom Grill und ohne Umwege.
            </h2>
            <div className="mt-7 max-w-2xl space-y-5 text-base leading-8 text-stone-300">
              <p>
                Troja Grill am Rathaus steht für ehrliche Küche im Herzen von Bad Homburg:
                saftiger Döner, würziger Iskender Kebap, frisch belegte Pide, Falafel und
                Lahmacun direkt aus der heißen Küche.
              </p>
              <p>
                Unser Anspruch ist einfach: gute Zutaten, kurze Wartezeiten und Gerichte,
                die genau dann schmecken, wenn man sie bestellt. Für die Mittagspause, den
                schnellen Stopp nach Feierabend oder ein entspanntes Essen mit Familie und
                Freunden.
              </p>
            </div>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#menu"
                className="rounded-full bg-amber-300 px-6 py-3 text-sm font-extrabold uppercase tracking-[0.14em] text-stone-950 transition hover:bg-amber-200"
              >
                Zur Speisekarte
              </a>
              <a
                href="tel:+4961726804191"
                className="rounded-full border border-stone-700 px-6 py-3 text-sm font-bold uppercase tracking-[0.14em] text-stone-100 transition hover:border-amber-300 hover:text-amber-200"
              >
                Jetzt anrufen
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {highlights.map(({ value, label }) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-stone-900 p-6 sm:p-8">
                <div className="font-serif text-4xl font-black text-amber-300 sm:text-5xl">
                  {value}
                </div>
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.18em] text-stone-400">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
