export default function Info() {
  return (
    <div
      id="info"
      className="flex min-h-screen w-full flex-col items-center justify-center bg-[#f5efe8] px-6 py-24 text-[#3f302b]"
    >
      <div className="w-full max-w-4xl text-center">
        <p className="font-['Cormorant_Garamond'] text-sm uppercase tracking-[0.25em] text-[#8b6f61]">
          Praktisk information
        </p>
        <h2 className="mt-3 font-['Great_Vibes'] text-6xl text-[#3f302b]">
          Vår bröllopsdag
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="border-t border-[#cdb9aa] pt-5">
            <p className="font-['Cormorant_Garamond'] text-sm uppercase tracking-[0.2em] text-[#8b6f61]">
              Datum
            </p>
            <p className="mt-2 font-['Cormorant_Garamond'] text-2xl">
              7 augusti 2027
            </p>
          </div>
          <div className="border-t border-[#cdb9aa] pt-5">
            <p className="font-['Cormorant_Garamond'] text-sm uppercase tracking-[0.2em] text-[#8b6f61]">
              Tid
            </p>
            <p className="mt-2 font-['Cormorant_Garamond'] text-2xl">
              kl. 15:00
            </p>
          </div>

          <div className="border-t border-[#cdb9aa] pt-5 md:col-span-2">
            <p className="font-['Cormorant_Garamond'] text-sm uppercase tracking-[0.2em] text-[#8b6f61]">
              Plats
            </p>
            <p className="mt-2 font-['Cormorant_Garamond'] text-2xl">
              Gustaf Vasa kyrka
            </p>
            <p className="font-['Cormorant_Garamond'] text-lg">
              Karlbergsvägen 1-5, 113 27 Stockholm
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center">
          <iframe
            title="Karta till Strandgården"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6842.698128489534!2d18.042879763624356!3d59.34386659133503!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x465f9d7016d986e7%3A0xc7a4146726ab7ec9!2sGustaf%20Vasa%20kyrka!5e0!3m2!1ssv!2sse!4v1787583609349!5m2!1ssv!2sse"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="h-64 w-full max-w-2xl rounded-sm border-0 shadow-[0_12px_30px_rgba(63,48,43,0.15)]"
          />
          <a
            href="https://www.google.com/maps/search/?api=1&query=Bröllopsvägen+12+Stockholm"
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
