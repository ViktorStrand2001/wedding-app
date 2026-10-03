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
      className="flex min-h-screen w-full items-center justify-center bg-[#f5efe8] px-6 py-24 text-[#3f302b]"
    >
      <div className="w-full max-w-[430px] flex flex-col items-center text-center  gap-6">
        <h2 className="mt-3 font-['Great_Vibes'] text-6xl text-[#3f302b]">
          Dagens program
        </h2>
        <div className="relative w-full">
          <div className="absolute left-[60px] top-0 h-full w-px bg-[#cdb9aa]" />

          {programItems.map((item) => (
            <div
              key={item.time}
              className="relative grid grid-cols-[52px_minmax(0,1fr)_52px] items-start gap-2 py-3"
            >
              <p className="pt-1 text-center font-['Cormorant_Garamond'] text-[0.9rem] uppercase tracking-[0.12em] text-[#3f302b]">
                {item.time}
              </p>

              <div className="flex min-w-0 flex-col items-center text-center">
                <p className="w-full font-['Cormorant_Garamond'] text-[1.1rem] uppercase tracking-[0.08em] text-[#3f302b] md:text-[1.25rem]">
                  {item.title}
                </p>
                {item.subtitle && (
                  <div className="mt-1 w-full text-center">
                    {item.mapUrl ? (
                      <a
                        href={item.mapUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="block font-['Cormorant_Garamond'] text-[0.85rem] italic leading-snug tracking-[0.02em] text-[#7b665d] underline decoration-[#7b665d]/60 underline-offset-4 transition-opacity hover:opacity-70"
                      >
                        {item.subtitle}
                      </a>
                    ) : (
                      <p className="w-full font-['Cormorant_Garamond'] text-[0.85rem] italic leading-snug tracking-[0.02em] text-[#7b665d]">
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
