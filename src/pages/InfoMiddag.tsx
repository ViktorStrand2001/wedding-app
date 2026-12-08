export default function InfoMiddag() {
  return (
    <section
      id="middag"
      className="wedding-section w-full px-6 py-20 text-[#3f302b] sm:py-24"
    >
      <div className="section-inner text-center">
        <p className="section-eyebrow">Efter vigseln</p>
        <h2 className="section-title mt-2">
          Mingel och middag
        </h2>

        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="info-card">
            <p className="section-eyebrow">
              Tid
            </p>
            <p className="mt-2 font-['Cormorant_Garamond'] text-2xl sm:text-3xl">
              kl. 17:00
            </p>
          </div>

          <div className="info-card">
            <p className="section-eyebrow">
              Plats
            </p>
            <p className="mt-2 font-['Cormorant_Garamond'] text-2xl sm:text-3xl">
              Grillska Huset
            </p>
            <p className="mt-1 font-['Cormorant_Garamond'] text-lg text-[#806b60]">
              Stortorget 3, 111 29 Stockholm
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center">
          <iframe
            title="Karta till Grillska Huset"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2035.4738778570409!2d18.068800677271604!3d59.3250419113639!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x465f77e28910e31f%3A0x658dc561bfa44827!2sGrillska%20Huset!5e0!3m2!1ssv!2sse!4v1791054972814!5m2!1ssv!2sse"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="map-frame h-64 w-full max-w-2xl border-0 sm:h-80"
          />
          <a
            href="https://maps.app.goo.gl/kGu28AbZ7DvPneLX8"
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
