export default function Hero() {
  return (
    <section id="top" className="relative min-h-[92vh] overflow-hidden bg-stone-950">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/troja-grill-hero.png')" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,10,9,0.96)_0%,rgba(12,10,9,0.82)_36%,rgba(12,10,9,0.25)_72%,rgba(12,10,9,0.72)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-stone-950 to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-7xl items-center px-5 pb-16 pt-32 sm:px-8">
        <div className="max-w-3xl">
          <p className="mb-6 inline-flex rounded-full border border-amber-200/25 bg-black/25 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-amber-100 backdrop-blur">
            Bad Homburg · Louisenstraße 115
          </p>
          <h1 className="font-serif text-6xl font-black leading-[0.9] text-white sm:text-7xl lg:text-8xl">
            Troja Grill
            <span className="mt-3 block text-3xl font-semibold italic text-amber-200 sm:text-4xl">
              am Rathaus
            </span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-stone-200 sm:text-xl">
            Türkische Grillküche mit frischem Döner, knusprigem Lahmacun, Pide und
            herzhaften Tellern. Schnell, freundlich und mitten in Bad Homburg.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#menu"
              className="rounded-full bg-amber-300 px-7 py-4 text-center text-sm font-extrabold uppercase tracking-[0.16em] text-stone-950 shadow-xl shadow-black/30 transition hover:bg-amber-200"
            >
              Speisekarte ansehen
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/25 bg-white/10 px-7 py-4 text-center text-sm font-bold uppercase tracking-[0.16em] text-white backdrop-blur transition hover:border-amber-200 hover:text-amber-100"
            >
              Kontakt & Anfahrt
            </a>
          </div>

          <div className="mt-12 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              ["Täglich frisch", "ab 11:00 Uhr"],
              ["Abholung", "direkt bestellen"],
              ["4,5 Sterne", "Google-Bewertung"],
            ].map(([title, detail]) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-black/25 p-4 backdrop-blur">
                <p className="text-sm font-bold text-white">{title}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-amber-100/70">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
