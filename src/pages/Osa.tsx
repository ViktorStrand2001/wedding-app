export default function Osa() {
  return (
    <section
      id="osa"
      className="wedding-section wedding-section--alternate w-full px-6 py-20 text-[#3f302b] sm:py-24"
    >
      <div className="section-inner text-center">
        <p className="section-eyebrow">
          Vi hoppas att du kan komma
        </p>
        <h2 className="section-title mt-2">
          OSA
        </h2>

        <p className="section-description mx-auto mt-6 max-w-2xl">
          Vi blir glada om du meddelar om du har möjlighet att komma. Om du
          behöver specialkost eller har någon allergi, meddela oss.
        </p>

        <div className="info-card mx-auto mt-8 max-w-xl">
          <p className="section-eyebrow">
            Svara senast
          </p>
          <p className="mt-2 font-['Cormorant_Garamond'] text-2xl">
            Senast den 30 juni 2027
          </p>
        </div>

        <div className="info-card mx-auto mt-4 max-w-xl">
          <p className="section-eyebrow">
            Kontakta Moa
          </p>
          <a
            href="tel:0725000675"
            className="text-link mt-2 inline-block font-['Cormorant_Garamond'] text-3xl"
          >
            072-500 06 75
          </a>
          <p className="section-description mt-3">
            Meddela Moa Hopstadius på telefonnummer ovan med ditt svar och eventuell
            information om specialkost eller allergier.
          </p>
          <p className="section-description mt-4">
            Vill du vara med och bidra till programmet? Hör av dig till
            Moa Hopstadius.
          </p>
        </div>
      </div>
    </section>
  )
}
