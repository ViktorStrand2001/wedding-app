export default function InfoMiddag() {
  return (
    <div
      id="middag"
      className="flex min-h-screen w-full flex-col items-center justify-center bg-[#f5efe8] px-6 py-24 text-[#3f302b]"
    >
      <div className="w-full max-w-4xl text-center">
        <h2 className="mt-3 font-['Great_Vibes'] text-6xl text-[#3f302b]">
          Mingel och middag
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="border-t border-[#cdb9aa] pt-5 md:col-span-2">
            <p className="font-['Cormorant_Garamond'] text-sm uppercase tracking-[0.2em] text-[#8b6f61]">
              Tid
            </p>
            <p className="mt-2 font-['Cormorant_Garamond'] text-2xl">
              kl. 17:00
            </p>
          </div>

          <div className="border-t border-[#cdb9aa] pt-5 md:col-span-2">
            <p className="font-['Cormorant_Garamond'] text-sm uppercase tracking-[0.2em] text-[#8b6f61]">
              Plats
            </p>
            <p className="mt-2 font-['Cormorant_Garamond'] text-2xl">
              Grillska Huset
            </p>
            <p className="font-['Cormorant_Garamond'] text-lg">
                Stortorget 3, 111 29 Stockholm
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2035.4738778570409!2d18.068800677271604!3d59.3250419113639!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x465f77e28910e31f%3A0x658dc561bfa44827!2sGrillska%20Huset!5e0!3m2!1ssv!2sse!4v1791054972814!5m2!1ssv!2sse"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-64 w-full max-w-2xl rounded-sm border-0 shadow-[0_12px_30px_rgba(63,48,43,0.15)]"
          />
          <a
            href="https://maps.app.goo.gl/kGu28AbZ7DvPneLX8"
            target="_blank"
            rel="noreferrer"
            className="mt-5 font-['Cormorant_Garamond'] text-lg underline underline-offset-4 transition-opacity hover:opacity-60"
          >
            Öppna vägbeskrivning
          </a>
          
        </div>
      </div>
    </div>
  );
}
