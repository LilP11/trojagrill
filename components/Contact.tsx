const hours = [
  { days: "Montag bis Samstag", time: "11:00 - 23:00 Uhr" },
  { days: "Sonntag", time: "11:30 - 22:00 Uhr" },
];

const contactCards = [
  {
    title: "Adresse",
    body: (
      <>
        Louisenstraße 115
        <br />
        61348 Bad Homburg
      </>
    ),
    action: "In Maps öffnen",
    href: "https://maps.google.com/?q=Louisenstra%C3%9Fe+115,+61348+Bad+Homburg",
  },
  {
    title: "Telefon",
    body: "+49 6172 6804191",
    action: "Jetzt anrufen",
    href: "tel:+4961726804191",
  },
  {
    title: "Bestellen",
    body: "Abholung und Lieferung über Lieferando oder direkt vor Ort.",
    action: "Route planen",
    href: "https://maps.google.com/?q=Troja+Grill+am+Rathaus+Bad+Homburg",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-stone-950 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.28em] text-amber-300">
              Kontakt
            </p>
            <h2 className="mt-4 font-serif text-4xl font-black leading-tight text-white sm:text-6xl">
              Zentral am Rathaus. Schnell erreichbar.
            </h2>
            <div className="mt-8 rounded-3xl border border-white/10 bg-stone-900 p-6">
              <h3 className="font-serif text-2xl font-bold text-white">Öffnungszeiten</h3>
              <div className="mt-5 space-y-4">
                {hours.map(({ days, time }) => (
                  <div key={days} className="flex items-center justify-between gap-5 border-b border-white/10 pb-4 last:border-0 last:pb-0">
                    <span className="text-sm font-bold uppercase tracking-[0.14em] text-stone-400">
                      {days}
                    </span>
                    <span className="text-right text-sm font-bold text-amber-200">{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="grid gap-4 sm:grid-cols-3">
              {contactCards.map(({ title, body, action, href }) => (
                <a
                  key={title}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="rounded-3xl border border-white/10 bg-stone-900 p-6 transition hover:border-amber-300/60 hover:bg-stone-800"
                >
                  <h3 className="font-serif text-xl font-bold text-white">{title}</h3>
                  <p className="mt-3 min-h-16 text-sm leading-6 text-stone-300">{body}</p>
                  <span className="mt-5 inline-block text-xs font-black uppercase tracking-[0.16em] text-amber-300">
                    {action}
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-5 h-80 overflow-hidden rounded-3xl border border-white/10 bg-stone-900">
              <iframe
                src="https://maps.google.com/maps?q=50.2237098,8.6232589&z=16&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "grayscale(0.2) contrast(1.05)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Troja Grill am Rathaus Standort"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
