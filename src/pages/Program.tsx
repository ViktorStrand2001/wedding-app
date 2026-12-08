const programItems = [
  {
    time: "14:30",
    title: "GÄSTER ANLÄNDER",
    subtitle: "Vi tar emot våra gäster i kyrkan",
  },
  {
    time: "15:00",
    title: "VIGSEL",
    subtitle: "Gustaf Vasa kyrka: Karlbergsvägen 1-5, 113 27 Stockholm",
    mapUrl:
      "https://maps.google.com/?q=Gustaf+Vasa+kyrka+Karlbergsv%C3%A4gen+1-5+Stockholm",
  },
  {
    time: "16:00",
    title: "MINGEL",
    subtitle:
      "Välkomstdrink och mingel på Grillska Huset: Stortorget 3, 111 29 Stockholm",
    mapUrl: "https://maps.google.com/?q=Grillska+Huset+Stortorget+3+Stockholm",
  },
  { time: "18:00", title: "MIDDAG", subtitle: "middagsbuffé serveras" },
  {
    time: "19:30",
    title: "TÅRSKÄRNING",
    subtitle: "Bröllopstårtan skärs av brudparet",
  },
  {
    time: "20:00",
    title: "FÖRSTA DANSEN",
    subtitle: "Brudparet dansar sin första dans tillsammans",
  },
  {
    time: "21:00",
    title: "FEST",
    subtitle: "Festen fortsätter under natten, fram till kl 01:00",
  },
];

export default function Program() {
  return (
    <section
      id="program"
      className="wedding-section w-full px-6 py-20 text-[#3f302b] sm:py-24"
    >
      <div className="section-inner flex flex-col items-center text-center">
        <p className="section-eyebrow">Lördag 7 augusti</p>
        <h2 className="section-title mt-2">
          Dagens program
        </h2>
        <div className="program-list mt-10 w-full">
          <div className="program-line" />

          {programItems.map((item) => (
            <div
              key={item.time}
              className="program-item"
            >
              <p className="program-time">
                {item.time}
              </p>

              <div className="program-event">
                <p className="font-['Cormorant_Garamond'] text-lg uppercase tracking-[0.08em] text-[#3f302b] sm:text-xl">
                  {item.title}
                </p>
                {item.subtitle && (
                  <div className="mt-1">
                    {item.mapUrl ? (
                      <a
                        href={item.mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="program-description underline decoration-[#cdb9aa] underline-offset-4 transition-opacity hover:opacity-70"
                      >
                        {item.subtitle}
                      </a>
                    ) : (
                      <p className="program-description">
                        {item.subtitle}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
