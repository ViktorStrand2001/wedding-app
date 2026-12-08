export default function Info() {
  return (
    <section
      id="info"
      className="wedding-section wedding-section--alternate w-full px-6 py-20 text-[#3f302b] sm:py-24"
    >
      <div className="section-inner text-center">
        <p className="section-eyebrow">
          Praktisk information
        </p>
        <h2 className="section-title mt-2">
          Vigsel
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="info-card">
            <p className="section-eyebrow">
              Datum
            </p>
            <p className="mt-2 font-['Cormorant_Garamond'] text-2xl sm:text-3xl">
              7 augusti 2027
            </p>
          </div>
          <div className="info-card">
            <p className="section-eyebrow">
              Tid
            </p>
            <p className="mt-2 font-['Cormorant_Garamond'] text-2xl sm:text-3xl">
              kl. 15:00
            </p>
          </div>

          <div className="info-card sm:col-span-2">
            <p className="section-eyebrow">
              Plats
            </p>
            <p className="mt-2 font-['Cormorant_Garamond'] text-2xl sm:text-3xl">
              Gustaf Vasa kyrka
            </p>
            <p className="mt-1 font-['Cormorant_Garamond'] text-lg text-[#806b60]">
              Karlbergsvägen 1-5, 113 27 Stockholm
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center">
          <iframe
            title="Karta till Gustaf Vasa kyrka"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6842.698128489534!2d18.042879763624356!3d59.34386659133503!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x465f9d7016d986e7%3A0xc7a4146726ab7ec9!2sGustaf%20Vasa%20kyrka!5e0!3m2!1ssv!2sse!4v1787583609349!5m2!1ssv!2sse"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="map-frame h-64 w-full max-w-2xl border-0 sm:h-80"
          />
          <a
            href="https://maps.app.goo.gl/8mvogtc655x85yyQ7"
            target="_blank"
            rel="noreferrer"
            className="text-link mt-4 font-['Cormorant_Garamond'] text-lg"
          >
            Öppna vägbeskrivning
          </a>
        </div>
      </div>
    </section>
  );
}
