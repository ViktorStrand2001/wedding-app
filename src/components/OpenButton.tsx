type OpenButtonProps = {
  isOpening: boolean;
  onClick: () => void;
};

export default function OpenButton({ isOpening, onClick }: OpenButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isOpening}
      aria-hidden={isOpening}
      tabIndex={isOpening ? -1 : 0}
      className={`rounded-full bg-[#3f302b] px-8 py-3 font-['Cormorant_Garamond'] text-lg text-white transition-opacity duration-100 hover:bg-[#59433b] focus:outline-none focus:ring-2 focus:ring-[#3f302b] focus:ring-offset-2 disabled:cursor-wait ${isOpening ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      {isOpening ? "Öppnar..." : "Klicka för att öppna"}
    </button>
  );
}
