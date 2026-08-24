export default function home() {
  return (
    <div>
      <div id="start" className="relative h-screen w-screen bg-[#f5efe8]">
        <img
          src="/image.jpg"
          alt="Wedding"
          className="w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 flex flex-col justify-between items-center text-center py-10">
          {/* TOP / CENTER BLOCK */}
          <div className="flex flex-col items-center">
            <h1 className="text-white text-4xl font-['Great_Vibes'] drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)] pb-2">
              Hjärtligt välkommen till vårt bröllop!
            </h1>
            <div className="mt-4 flex flex-col items-center font-['Cormorant_Garamond'] text-white text-2xl tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]">
              <p>Viktor Strand</p>
              <p className="font-['Great_Vibes'] text-3xl leading-none">&</p>
              <p>Ida Hopstadius</p>
            </div>
            <p className="text-white text-lg font-['Cormorant_Garamond'] tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]">
              7 Augusti 2027
            </p>
          </div>

          {/* BOTTOM BLOCK */}
          <div className="flex flex-col items-center font-[Lora] text-white text-lg drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)] mb-15">
            <p></p>
          </div>
        </div>
      </div>
    </div>
  );
}
