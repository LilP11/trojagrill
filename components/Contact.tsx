const hours = [
  { days: "Montag – Samstag", time: "11:00 – 23:00 Uhr" },
  { days: "Sonntag", time: "11:30 – 22:00 Uhr" },
];

function IconLocation() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function IconClock() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.948V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="py-28 bg-[#0f0f0f]">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.5em] uppercase text-[#C9A84C] mb-4">
            Besuchen Sie uns
          </p>
          <h2 className="font-serif text-5xl font-bold text-[#F0EDE8] mb-5">
            Kontakt &amp; Anfahrt
          </h2>
          <div className="flex items-center justify-center gap-5">
            <div className="h-px w-16 bg-[#C9A84C]/30" />
            <svg className="w-3 h-3 text-[#C9A84C]" viewBox="0 0 12 12" fill="currentColor">
              <path d="M6 0l1.5 4.5H12L8.25 7.5 9.75 12 6 9 2.25 12 3.75 7.5 0 4.5h4.5z" />
            </svg>
            <div className="h-px w-16 bg-[#C9A84C]/30" />
          </div>
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {/* Address */}
          <div className="border border-[#C9A84C]/15 p-8 bg-[#0D0D0D] hover:border-[#C9A84C]/35 transition-colors duration-200">
            <div className="text-[#C9A84C] mb-5">
              <IconLocation />
            </div>
            <h3 className="font-serif text-lg text-[#F0EDE8] mb-3">Adresse</h3>
            <address className="not-italic text-[#F0EDE8]/55 leading-relaxed text-sm">
              Louisenstraße 115
              <br />
              61348 Bad Homburg
              <br />
              Hessen, Deutschland
            </address>
            <a
              href="https://maps.google.com/?q=Louisenstraße+115,+61348+Bad+Homburg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-5 text-[10px] tracking-[0.25em] uppercase text-[#C9A84C]/70 hover:text-[#C9A84C] transition-colors border-b border-[#C9A84C]/30 pb-0.5"
            >
              In Maps öffnen →
            </a>
          </div>

          {/* Hours */}
          <div className="border border-[#C9A84C]/15 p-8 bg-[#0D0D0D] hover:border-[#C9A84C]/35 transition-colors duration-200">
            <div className="text-[#C9A84C] mb-5">
              <IconClock />
            </div>
            <h3 className="font-serif text-lg text-[#F0EDE8] mb-3">Öffnungszeiten</h3>
            <div className="space-y-4">
              {hours.map(({ days, time }) => (
                <div key={days}>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#F0EDE8]/35 mb-0.5">
                    {days}
                  </p>
                  <p className="text-[#F0EDE8]/70 text-sm">{time}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Phone */}
          <div className="border border-[#C9A84C]/15 p-8 bg-[#0D0D0D] hover:border-[#C9A84C]/35 transition-colors duration-200">
            <div className="text-[#C9A84C] mb-5">
              <IconPhone />
            </div>
            <h3 className="font-serif text-lg text-[#F0EDE8] mb-3">Telefon</h3>
            <a
              href="tel:+4961726804191"
              className="text-[#F0EDE8]/70 hover:text-[#C9A84C] transition-colors text-sm"
            >
              +49 6172 6804191
            </a>
            <div className="mt-6 pt-6 border-t border-[#C9A84C]/10">
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#F0EDE8]/35 mb-1">
                Lieferung &amp; Abholung
              </p>
              <p className="text-[#F0EDE8]/55 text-sm">
                Lieferando &amp; direkte Bestellung
              </p>
            </div>
          </div>
        </div>

        {/* Map embed */}
        <div className="w-full h-72 border border-[#C9A84C]/15 overflow-hidden">
          <iframe
            src="https://maps.google.com/maps?q=50.2237098,8.6232589&z=16&output=embed"
            width="100%"
            height="100%"
            style={{
              border: 0,
              filter: "grayscale(1) brightness(0.6) contrast(1.2)",
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Troja Grill am Rathaus Standort"
          />
        </div>
      </div>
    </section>
  );
}
