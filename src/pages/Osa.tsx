export default function Osa() {
  return (
    <section
      id="osa"
      className="flex min-h-screen w-full flex-col items-center justify-center bg-[#f5efe8] px-6 py-24 text-[#3f302b]"
    >
      <div className="w-full max-w-4xl text-center">
        <p className="font-['Cormorant_Garamond'] text-sm uppercase tracking-[0.25em] text-[#8b6f61]">
          Vi hoppas att du kan komma
        </p>
        <h2 className="mt-3 font-['Great_Vibes'] text-6xl text-[#3f302b]">
          OSA
        </h2>

        <p className="mx-auto mt-8 max-w-2xl font-['Cormorant_Garamond'] text-xl leading-relaxed">
          Vi blir glada om du meddelar om du har möjlighet att komma. Om du
          behöver specialkost eller har någon allergi, berätta det gärna
          samtidigt.
        </p>

        <div className="mx-auto mt-8 max-w-xl border-t border-[#cdb9aa] pt-5">
          <p className="font-['Cormorant_Garamond'] text-sm uppercase tracking-[0.2em] text-[#8b6f61]">
            Svara senast
          </p>
          <p className="mt-2 font-['Cormorant_Garamond'] text-2xl">
            Senast den 30 juni 2027
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-xl border-t border-[#cdb9aa] pt-6">
          <p className="font-['Cormorant_Garamond'] text-sm uppercase tracking-[0.2em] text-[#8b6f61]">
            Kontakta Moa
          </p>
          <a
            href="tel:0725000675"
            className="mt-2 inline-block font-['Cormorant_Garamond'] text-3xl underline decoration-[#cdb9aa] underline-offset-4 transition-opacity hover:opacity-60"
          >
            072-500 06 75
          </a>
          <p className="mt-3 font-['Cormorant_Garamond'] text-lg leading-relaxed">
           Meddela Moa Hopstadius på telefonnummer ovan med ditt svar och eventuell
            information om specialkost eller allergier.
          </p>
          <p className="mt-4 font-['Cormorant_Garamond'] text-lg leading-relaxed">
            Vill du vara med och bidra till programmet? Hör av dig till
            Moa Hopstadius.
          </p>
        </div>
      </div>
    </section>
  )
}
